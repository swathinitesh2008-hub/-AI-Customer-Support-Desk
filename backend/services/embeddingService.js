
let extractor;

async function getExtractor() {
    if (!extractor) {
        const { pipeline } = await import("@huggingface/transformers");

        console.log("Loading embedding model...");

        extractor = await pipeline(
            "feature-extraction",
            "onnx-community/all-MiniLM-L6-v2-ONNX"
        );

        console.log("Embedding model loaded!");
    }

    return extractor;
}

async function generateEmbedding(text) {
    const model = await getExtractor();

    const output = await model(text, {
        pooling: "mean",
        normalize: true
    });

    return output.tolist()[0];
}

module.exports = generateEmbedding;
