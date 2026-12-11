
require("dotenv").config();

const generateAIResponse = require("./services/aiService");

async function testGroq() {
    try {
        const answer = await generateAIResponse(
            "How can I reset my password?",
            `Customers can reset their password by clicking
            Forgot Password on the login page.
            They must follow the instructions sent to their email.`
        );

        console.log("\nGroq AI Response:\n");
        console.log(answer);

    } catch (error) {
        console.log("Groq test failed.");
        console.log(error.message);
    }
}

testGroq();
