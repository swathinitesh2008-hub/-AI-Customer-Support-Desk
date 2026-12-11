
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const findRelevantFAQs = require("./services/retrievalService");

async function testRetrieval() {
    try {
        await connectDB();

        const question = "I forgot my password. How can I recover it?";

        console.log("\nCustomer Question:", question);
        console.log("\nSearching FAQ knowledge base...\n");

        const results = await findRelevantFAQs(question);

        results.forEach((faq, index) => {
            console.log(`Result ${index + 1}`);
            console.log("Question:", faq.question);
            console.log("Answer:", faq.answer);
            console.log("Category:", faq.category);
            console.log("Similarity:", faq.score.toFixed(4));
            console.log("---------------------------");
        });

    } catch (error) {
        console.error("Retrieval test failed:", error);

    } finally {
        await mongoose.connection.close();
    }
}

testRetrieval();
