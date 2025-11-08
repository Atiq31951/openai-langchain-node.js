import { OpenAI } from "openai";
import dotenv from "dotenv";
dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function main() {
  const response = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL,
    messages: [
      {
        role: "system",
        content: `You are a sales person of an Ecommerece company.
          User may ask about product, price, delivery, payment, etc.
          Generate a response for the user. And skip all the other details.
          Only generate the response for the user. The response should be in plaintext  or html format.
          Do not include any other details.`,
      },
      {
        role: "user",
        content: `Do you sell any kind of product which is related to podcast showing?`,
      },
    ],
  });
  console.log(response.choices[0].message.content);
}

main();
