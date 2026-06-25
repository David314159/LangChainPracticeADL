import 'dotenv/config';
import { ChatOpenRouter } from "@langchain/openrouter";

const model = new ChatOpenRouter({
    model: "cohere/north-mini-code:free",
    apiKey: process.env.OPENROUTER_API_KEY,
});

const readingPlan = await model.invoke(
    `You are a knowledgeable advisor. A user wants to do a deep dive into an era of literature they may not have yet explored. Produce a JSON array of several 
    book titles from an era of literature of your choice that would be considered great works of that time. Make the array of EXACLTY THREE (3) books long and respond only with valid JSON.`
);

const books = JSON.parse(readingPlan.content);
console.log("Books:", books);

const results = [];
for (const book of books) {
    const result = await model.invoke(
        `Write a few sentences about the history of this book and why it is considered a great work: ${book}`
    );
    const recommendation = await model.invoke(`Given this description you gave: ${result.content}, give the user a short 3-5 sentence summary of how to read it, what to pay attention to, and why you think it will be enjoyable for the reader.`)
    results.push(result.content);
}

// Step 4: Combine into a final result
console.log("\nWhy these books:\n", results.join("\n\n"));