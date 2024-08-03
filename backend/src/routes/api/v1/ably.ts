import cors from "cors";
import express from "express";
import {Rest} from "ably";

const router = express.Router();
router.use(cors());
router.use(express.json());

const ably = new Rest({key: process.env.ABLY_API_KEY });

router.post("/", async (req: express.Request<{id: string}>, res) => {

    const tokenRequest = await ably.auth.createTokenRequest({clientId: req.params.id });

    return res.status(200).send(tokenRequest);
});

export default router;
