import dotenv from 'dotenv';
dotenv.config()
import { ChatGroq } from "@langchain/groq";
import { HumanMessage } from "@langchain/core/messages";
import rl from 'readline/promises'
import { stdin, stdout } from 'process';

const readline = rl.createInterface({
    input: stdin,
    output: stdout
})

const model = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY, // Default value.
  model: "openai/gpt-oss-120b",
});

while(true) {
    let userInput = await readline.question("Enter your message:  ")

    let response = await model.stream([
        {
            role: "user",
            content: userInput,
        }
    ])

    for await (const chunk of response) {
        process.stdout.write(chunk.content)
    }

    process.stdout.write("\n")
}
