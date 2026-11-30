const express = require('express');
const fetch = require('node-fetch');
const app = express();

app.use(express.json());

// Pulls your secret API key safely from Render's Environment Variables
const API_KEY = process.env.OPENAI_API_KEY;

app.post('/chat', async (req, res) => {
    const userPrompt = req.body.prompt;

    if (!userPrompt) {
        return res.status(400).json({ reply: "No prompt provided." });
    }

    try {
        // Send the message to OpenAI securely from the server backend
        const aiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                messages: [{ role: "user", content: userPrompt }]
            })
        });

        const data = await aiResponse.json();

        if (data.choices && data.choices[0] && data.choices[0].message) {
            const replyText = data.choices[0].message.content;
            res.json({ reply: replyText });
        } else {
            console.error("OpenAI Error Response:", data);
            res.status(500).json({ reply: "AI service returned an unexpected format." });
        }

    } catch (error) {
        console.error(error);
        res.status(500).json({ reply: "Server error connecting to AI." });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Proxy server running on port ${PORT}`));
```[cite: 13]

### How to Apply:
1. Replace everything in your `index.js` file with the code block above[cite: 13].
2. Save and push/redeploy on Render.
3. Verify the build succeeds in your Render logs without any exit status 1 errors[cite: 14].
