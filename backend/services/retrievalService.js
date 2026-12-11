
const FAQ = require("../models/FAQ");
const generateEmbedding = require("./embeddingService");

function cosineSimilarity(vectorA, vectorB) {
    let dotProduct = 0;
    let magnitudeA = 0;
    let magnitudeB = 0;

    for (let i = 0; i < vectorA.length; i++) {
        dotProduct += vectorA[i] * vectorB[i];
        magnitudeA += vectorA[i] * vectorA[i];
        magnitudeB += vectorB[i] * vectorB[i];
    }

    if (magnitudeA === 0 || magnitudeB === 0) {
        return 0;
    }

    return dotProduct / (
        Math.sqrt(magnitudeA) * Math.sqrt(magnitudeB)
    );
}

async function findRelevantFAQs(question, topK = 3) {
    const queryEmbedding = await generateEmbedding(question);

    const faqs = await FAQ.find({
        embedding: { $exists: true, $ne: [] }
    });

    const results = faqs.map((faq) => {
        const score = cosineSimilarity(
            queryEmbedding,
            faq.embedding
        );

        return {
            question: faq.question,
            answer: faq.answer,
            category: faq.category,
            score: score
        };
    });

    results.sort((a, b) => b.score - a.score);

    return results.slice(0, topK);
}

module.exports = findRelevantFAQs;
