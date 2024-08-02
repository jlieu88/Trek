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

                if (data.documentName == "") {
                    // Data has not loaded yet
                    return null;
                }
                const dbData = await notesModel.findOne({ trip_item_key: data.documentName });
                if (dbData) {
                    return dbData.notes;
                } else {
                    const notes = Y.encodeStateAsUpdate(new Y.Doc());
                    return notes;
                }
              },
              store: async (data: storePayload) => {
                const dbData = await notesModel.findOne({ trip_item_key: data.documentName });

                if (dbData) {
                  dbData.notes = data.state;
                  await dbData.save();
                } else {
                    await notesModel.create({
                        trip_item_key: data.documentName,
                        notes: data.state
                    })
                }
              },
            })
        ]
    });

    app.ws("/collaboration", (ws, req) => {
        const context = {
            user: {
                id: 1234,
                name: "Test"
            }
        };

        hocusServer.handleConnection(ws, req, context);
     });

    return app;
}
