# LLM Integration: Simple Project Notes

## What this project does

This project is a small Node.js command-line program that sends a question to a Groq-hosted AI model and prints the answer in the terminal.

It does not currently show a web page or browser interface. The whole flow starts when you run `index.js`.

## Main files

- `index.js` contains the program logic.
- `package.json` contains project settings and dependencies.
- `.env` stores the Groq API key as an environment variable.
- `node_modules/` contains the installed JavaScript packages.

## Complete code

This is the complete code stored in `index.js`:

```js
import dotenv from "dotenv";
dotenv.config();

import { ChatGroq } from "@langchain/groq";
import { HumanMessage } from "@langchain/core/messages";

const model = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY,
  model: "openai/gpt-oss-120b",
});

const message = new HumanMessage(
  "ai career for a mca student fresher in one line"
);

const res = await model.invoke([message]);

console.log(res.content);
```

## Step-by-step explanation

### Step 1: Import the dotenv package

```js
import dotenv from "dotenv";
```

This imports a package called `dotenv`. It allows the program to read environment variables from a `.env` file.

Environment variables are settings that should stay outside the JavaScript code. Here, they help keep the API key private.

### Step 2: Load the `.env` file

```js
dotenv.config();
```

This reads the `.env` file and loads its values into `process.env`.

For example, if `.env` contains:

```text
GROQ_API_KEY=your_api_key
```

it becomes available in JavaScript as:

```js
process.env.GROQ_API_KEY
```

### Step 3: Import ChatGroq

```js
import { ChatGroq } from "@langchain/groq";
```

`ChatGroq` is the LangChain class used to communicate with Groq's AI models.

### Step 4: Import HumanMessage

```js
import { HumanMessage } from "@langchain/core/messages";
```

`HumanMessage` gives the prompt a clear user or human role.

### Step 5: Create the AI model object

```js
const model = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY,
  model: "openai/gpt-oss-120b",
});
```

The `model` variable stores the configured Groq chat model.

- `apiKey` proves to Groq that your program is allowed to make a request.
- `model` selects `openai/gpt-oss-120b`, which generates the response.
- `new ChatGroq(...)` creates the model connection object.

### Step 6: Create the prompt

```js
const message = new HumanMessage(
  "ai career for a mca student fresher in one line"
);
```

This creates one human message containing the question:

> What is an AI career for an MCA student fresher in one line?

`message` represents this question in LangChain's message format.

### Step 7: Send the prompt to the model

```js
const res = await model.invoke([message]);
```

This performs the following actions:

1. Sends `[message]` to the Groq model.
2. Waits for the response because `await` is used.
3. Stores the response object in `res`.

The square brackets create a message array because chat APIs can receive multiple messages, such as system, human, and previous assistant messages.

### Step 8: Print the answer

```js
console.log(res.content);
```

The response object contains a `content` property. This line prints only the AI's answer in the terminal.

## Full request flow

```text
Run index.js
    |
    v
Load GROQ_API_KEY from .env
    |
    v
Create the ChatGroq model
    |
    v
Create a HumanMessage with the prompt
    |
    v
Send the prompt to Groq over the internet
    |
    v
Receive the AI response
    |
    v
Print res.content in the terminal
```

## How to run it

Make sure Node.js and the project dependencies are installed, then run:

```bash
node index.js
```

The answer will appear in the terminal.
