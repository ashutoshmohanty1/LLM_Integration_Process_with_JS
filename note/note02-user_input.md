# User Input with Groq AI

## Complete code

This is the complete code currently stored in `index.js`:

```js
import dotenv from "dotenv";
dotenv.config();

import { ChatGroq } from "@langchain/groq";
import { HumanMessage } from "@langchain/core/messages";
import rl from "readline/promises";
import { stdin, stdout } from "process";

const readline = rl.createInterface({
  input: stdin,
  output: stdout,
});

const model = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY,
  model: "openai/gpt-oss-120b",
});

while (true) {
  const userInput = await readline.question("Enter your message:  ");

  const response = await model.stream([
    {
      role: "user",
      content: userInput,
    },
  ]);

  for await (const chunk of response) {
    process.stdout.write(chunk.content);
  }

  process.stdout.write("\n");
}
```

## What this program does

This program creates an interactive terminal chat.

It asks the user to type a message, sends that message to a Groq AI model, receives the answer as a stream, and prints the answer in the terminal.

After showing the answer, it asks for another message again. The program keeps running until you stop it with `Ctrl + C`.

## Step-by-step explanation

### Step 1: Load environment variables

```js
import dotenv from "dotenv";
dotenv.config();
```

`dotenv` reads the `.env` file.

The Groq API key is kept inside `.env` and becomes available through:

```js
process.env.GROQ_API_KEY
```

This keeps the secret API key out of the main JavaScript code.

### Step 2: Import the required classes and modules

```js
import { ChatGroq } from "@langchain/groq";
import { HumanMessage } from "@langchain/core/messages";
import rl from "readline/promises";
import { stdin, stdout } from "process";
```

- `ChatGroq` connects the program to Groq AI.
- `HumanMessage` is a LangChain message type for the user's message.
- `readline/promises` allows the program to ask questions in the terminal.
- `stdin` represents keyboard input.
- `stdout` represents terminal output.

### Step 3: Create the terminal input interface

```js
const readline = rl.createInterface({
  input: stdin,
  output: stdout,
});
```

This creates an interface that:

- Reads text entered on the keyboard using `input: stdin`.
- Prints prompts and other output using `output: stdout`.

This interface lets the program communicate with the user through the terminal.

### Step 4: Create the Groq model

```js
const model = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY,
  model: "openai/gpt-oss-120b",
});
```

This creates the AI model object.

- `apiKey` provides authentication.
- `model` chooses `openai/gpt-oss-120b`.
- `model.stream(...)` can send a message and receive the response piece by piece.

### Step 5: Start an endless chat loop

```js
while (true) {
  // Chat code
}
```

The `while (true)` loop runs forever.

After each response, the program returns to the beginning of the loop and asks for a new message.

Stop the program manually with `Ctrl + C`.

### Step 6: Ask the user for input

```js
const userInput = await readline.question("Enter your message:  ");
```

This:

1. Prints `Enter your message:`.
2. Waits for the user to type text.
3. Waits until the user presses Enter.
4. Stores the text in `userInput`.

`await` means the program pauses at this line until the user gives an answer.

### Step 7: Send the input to the AI

```js
const response = await model.stream([
  {
    role: "user",
    content: userInput,
  },
]);
```

This sends a message to Groq.

- `role: "user"` says that the message came from the user.
- `content: userInput` contains the text entered in the terminal.
- `model.stream(...)` asks for a streaming response.

Unlike `invoke()`, `stream()` gives the answer in small pieces as it is generated.

### Step 8: Print each response piece

```js
for await (const chunk of response) {
  process.stdout.write(chunk.content);
}
```

The response is an asynchronous stream.

The `for await` loop waits for each new piece, called a `chunk`.

`chunk.content` contains part of the answer, and `process.stdout.write()` prints that part without automatically starting a new line.

Printing chunk by chunk makes the answer appear gradually instead of all at once.

### Step 9: Add a new line

```js
process.stdout.write("\n");
```

After the complete answer is printed, `\n` moves the terminal cursor to the next line.

The loop then starts again and displays the next `Enter your message:` prompt.

## Complete program flow

```text
Start index.js
    |
Load .env and the GROQ_API_KEY
    |
Create the keyboard interface
    |
Create the Groq AI model
    |
Enter an endless while loop
    |
Ask the user to enter a message
    |
Wait for the Enter key
    |
Send the message to Groq as a streaming request
    |
Receive and print response pieces
    |
Move to a new line
    |
Repeat the loop and ask for another message
```

## Important beginner concepts

- `while (true)` creates an infinite loop.
- `await` pauses and waits for a result before continuing.
- `process.env.GROQ_API_KEY` reads the API key from the environment.
- `model.stream(...)` receives the AI answer in real time.
- `for await (... of ...)` processes every part of the streaming response.
- `process.stdout.write(...)` prints text without automatically adding a new line.
- `Ctrl + C` stops the program.
