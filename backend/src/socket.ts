import {Application} from "express";
import expressWs from "express-ws";
import http from "http";
import { fetchPayload, Server, storePayload } from "@hocuspocus/server";
import {Database} from "@hocuspocus/extension-database";
import { tripModel } from "./routes/mongodb/schemas/tripModel";
import {notesModel} from "./routes/mongodb/schemas/notesModel";
import StarterKit from "@tiptap/starter-kit"
import Collaboration from "@tiptap/extension-collaboration"
import CollaborationCursor from "@tiptap/extension-collaboration-cursor"
import * as Y from 'yjs';
import {TiptapTransformer} from "@hocuspocus/transformer"
import { Types } from "mongoose";

// Be very careful! There is a SECURITY vulnerability if HOSTNAME is not set as an
// environment variable on production.
const ORIGIN = process.env.HOSTNAME ? process.env.HOSTNAME : "http://localhost:5173";

export default function addSockets(origApp: Application) {
    const { app } = expressWs(origApp);
    const hocusServer = Server.configure({
        extensions: [
            new Database({
              fetch: async (data: fetchPayload) => {
                console.log("Fetching from db");
                const dbData = await notesModel.findOne({ trip_item_key: data.documentName });
                if (dbData) {
                    return dbData.notes;
                } else {
                    console.log("returning null");
                    const {notes} = await notesModel.create({
                        trip_item_key: data.documentName,
                        notes: Y.encodeStateVector(TiptapTransformer.toYdoc({}, "default", [StarterKit, Collaboration, CollaborationCursor]))
                    })
                    return notes;
                }
              },
              store: async (data: storePayload) => {
                  console.log("about to upload for", data.documentName);
                const dbData = await notesModel.findOne({ trip_item_key: data.documentName });

                if (dbData) {
                    console.log("found data");
                  dbData.notes = data.state;
                  await tripModel.findOneAndUpdate({ trip_item_key: data.documentName }, dbData, {upsert: true});
                } else {
                    console.log("Creating updated data for", data.documentName);
                    await tripModel.create({
                        trip_item_key: data.documentName,
                        notes: data.state
                    })
                }
              },
            })
            // new Database({
            //   fetch: async (data: fetchPayload) => {
            //     console.log("Fetching from db");
            //     const dbData = await tripModel.findOne({ _id: data.documentName });
            //     console.log(dbData);
            //     const index = Number(data.requestParameters.get("index"));
            //     if (dbData && !isNaN(index)) {
            //       const item = dbData.trip_items[index];
            //       return item.notes ?? null;
            //     } else {
            //       return null;
            //     }
            //   },
            //   store: async (data: storePayload) => {
            //     const dbData = await tripModel.findOne({ _id: data.documentName });
            //     const index = Number(data.requestParameters.get("index"));
            //     if (dbData && !isNaN(index)) {
            //       const item = dbData.trip_items[index];
            //       item.notes = data.state;
            //       await tripModel.findOneAndUpdate({ _id: data.documentName }, dbData);
            //     }
            //   },
            // })
        ]
    });

    app.ws("/collaboration", (ws, req) => {
        const context = {
            user: {
                id: 1234,
                name: "Test"
            }
        };

        console.log("WE GOT A SOCKET CONNECTION ON 3001!!!");

        hocusServer.handleConnection(ws, req, context);
     });

    return app;
}
