const OpenAI = require("openai");

// The client gets the API key from the environment variable `OPENAI_API_KEY`.
const openai = new OpenAI();

async function generateContent(prompt) {

    const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            { role: "user", content: prompt }
        ]
    });

    return response.choices[0].message.content;

}

module.exports = { generateContent };