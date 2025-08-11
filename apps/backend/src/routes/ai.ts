import { streamText } from 'ai';
import { Router } from 'express';
import { ollama } from 'ollama-ai-provider';

const router = Router();


router.post("/chat", async (req, res) => {
    const { messages } = await req.body;

    const result = streamText({
        model: ollama("llama3.2"),
        messages: messages,
    });

    result.pipeTextStreamToResponse(res)
})
