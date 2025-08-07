import { Router } from 'express';
import { Blog } from '../types/blog';
import { getBlogById } from '../data/blogs';
import { generateText, streamText } from 'ai';
import { ollama } from 'ollama-ai-provider';

const router = Router();

router.post("/summarize", async (req, res) => {
    const { id } = await req.body;
    const withStreaming = req.query.withStreaming
    const blog: Blog | undefined = getBlogById(id);

    if (withStreaming) {
        const result = streamText({
            model: ollama("llama3.2"),
            system: 'Summarize the following text in `three sentences`, focusing on the topic...',
            prompt: `Text: ${blog?.content}`,
        });

        result.pipeTextStreamToResponse(res)
    } else {
        const { text } = await generateText({
            model: ollama("llama3.2"),
            system: 'Summarize the following text in `three sentences`, focusing on the topic...',
            prompt: `Text: ${blog?.content}`,
        });

        res.json({ summary: text })
    }



});

export default router;