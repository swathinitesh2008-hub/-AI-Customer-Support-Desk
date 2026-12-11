
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const FAQ = require("./models/FAQ");

const generateEmbedding = require("./services/embeddingService");

async function generateFAQEmbeddings() {
    try {
        await connectDB();

        const faqs = await FAQ.find();

        console.log("Total FAQs:", faqs.length);

        for (const faq of faqs) {
            const text = `
                Question: ${faq.question}
                Answer: ${faq.answer}
                Category: ${faq.category}
                Keywords: ${faq.keywords.join(", ")}
            `;

            const embedding = await generateEmbedding(text);

            faq.embedding = embedding;

            await faq.save();

            console.log(
                `Embedding generated for: ${faq.question}`
            );
            console.log("Vector dimensions:", embedding.length);
        }

        console.log("\nAll FAQ embeddings generated!");

    } catch (error) {
        console.error("Embedding generation failed:", error);

    } finally {
        await mongoose.connection.close();
    }
}

generateFAQEmbeddings();
