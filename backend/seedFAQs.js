
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const FAQ = require("./models/FAQ");

const faqs = [
    {
        question: "How can I reset my password?",
        answer: "Click Forgot Password on the login page. Enter your registered email address and follow the password reset instructions sent to your email.",
        category: "Account",
        keywords: ["password", "reset", "login", "forgot password"]
    },
    {
        question: "How can I track my order?",
        answer: "Log in to your account, open My Orders and select Track Order to view your order status.",
        category: "Orders",
        keywords: ["order", "tracking", "delivery", "shipping"]
    },
    {
        question: "How can I request a refund?",
        answer: "Log in to your account, open your order history and submit a refund request for the eligible order.",
        category: "Payments",
        keywords: ["refund", "money", "return", "payment"]
    },
    {
        question: "How can I contact customer support?",
        answer: "You can contact customer support by creating a support ticket through the customer support portal.",
        category: "Support",
        keywords: ["contact", "help", "support", "ticket"]
    },
    {
        question: "How can I change my email address?",
        answer: "Log in to your account, open your profile settings and update your registered email address.",
        category: "Account",
        keywords: ["email", "change email", "profile", "account"]
    },
    {
        question: "What should I do if my payment fails?",
        answer: "Check your payment details and available balance. If the payment continues to fail, contact customer support with the transaction details.",
        category: "Payments",
        keywords: ["payment", "failed", "transaction", "money"]
    }
];

async function seedFAQs() {
    try {
        await connectDB();

        const operations = faqs.map((faq) => ({
            updateOne: {
                filter: { question: faq.question },
                update: { $set: faq },
                upsert: true
            }
        }));

        await FAQ.bulkWrite(operations);

        console.log("FAQs added successfully!");

        const allFAQs = await FAQ.find();
        console.log("Total FAQs:", allFAQs.length);

    } catch (error) {
        console.error("FAQ seeding failed:", error.message);

    } finally {
        await mongoose.connection.close();
    }
}

seedFAQs();
