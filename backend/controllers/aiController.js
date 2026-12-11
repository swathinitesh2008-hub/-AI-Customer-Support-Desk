
const findRelevantFAQs = require("../services/retrievalService");
const generateAIResponse = require("../services/aiService");

const chatWithAI = async (req, res) => {
    try {
        const { question } = req.body;

        if (!question || !question.trim()) {
            return res.status(400).json({
                message: "Please enter a question."
            });
        }

        // Step 1: Find relevant FAQs
        const relevantFAQs = await findRelevantFAQs(question);

        // Step 2: Prepare FAQ context
        const context = relevantFAQs.map((faq) => {
            return `
Question: ${faq.question}
Answer: ${faq.answer}
Category: ${faq.category}
`;
        }).join("\n");

        // Step 3: Generate answer using Groq
        const answer = await generateAIResponse(
            question,
            context
        );

        // Step 4: Send answer to frontend
        res.status(200).json({
            answer,
            sources: relevantFAQs.map((faq) => faq.question)
        });

    } catch (error) {
        console.error("AI Controller Error:", error);

        res.status(500).json({
            message: "AI Assistant could not process your question."
        });
    }
};

module.exports = { chatWithAI };
