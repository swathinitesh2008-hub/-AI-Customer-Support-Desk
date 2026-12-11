
const Groq = require("groq-sdk");

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

const generateAIResponse = async (question, context) => {
    try {
        const completion = await groq.chat.completions.create({
            model: process.env.GROQ_MODEL || "openai/gpt-oss-120b",

            messages: [
                {
                    role: "system",
                    content: `
You are an AI customer support assistant.

Answer customer questions using the provided FAQ information.

Rules:
1. Be polite and helpful.
2. Give clear and simple answers.
3. Use the FAQ information as your source.
4. Do not invent company policies.
5. If the answer is not available, say:
"I couldn't find that information in our knowledge base.
Please contact a support agent."
                    `
                },
                {
                    role: "user",
                    content: `
FAQ INFORMATION:
${context}

CUSTOMER QUESTION:
${question}
                    `
                }
            ],

            temperature: 0.3,
            max_completion_tokens: 500
        });

        return completion.choices[0].message.content;

    } catch (error) {
        console.error("Groq API Error:", error.message);
        throw error;
    }
};

module.exports = generateAIResponse;
