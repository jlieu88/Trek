import cors from "cors";
import express from "express";
import {Rest} from "ably";

const router = express.Router();
router.use(cors());
router.use(express.json());

const ably = new Rest({key: process.env.ABLY_API_KEY });

router.get("/", async (req: express.Request<{id: string}>, res) => {
    console.log("query was", req.query);
    if (!req.query.id || !(req.query.id instanceof String || typeof req.query.rnd === "string")) {
        return res.status(400).send({error: "Bad request"});
    }
    const tokenRequest = await ably.auth.createTokenRequest({clientId: req.query.id as string });

    return res.status(200).send(tokenRequest);
});

export default router;
