# AI API Development Roadmap

**Goal:** Build your own AI-powered REST API for company applications\
**Primary language:** JavaScript\
**Backend:** Node.js + Express.js\
**Suggested duration:** 12 weeks (adjust based on your available study
time)

------------------------------------------------------------------------

## 1. Project Goal

Build a secure AI API that can be used by React apps, internal company
tools, or other authorized clients.

The API should eventually support:

-   Sending questions to an AI model.
-   Returning AI-generated answers.
-   Saving and retrieving chat history.
-   Uploading approved company documents.
-   Searching document content with RAG.
-   Authentication and role-based access.
-   Logging, testing, and deployment.

> Start with sample or public documents. Do not connect real company
> data or systems without written authorization.

## 2. Learning Roadmap

### Phase 1 --- JavaScript Fundamentals (Weeks 1--2)

Learn:

-   `let`, `const`, data types, operators.
-   Functions and arrow functions.
-   Arrays and objects.
-   `map()`, `filter()`, `reduce()`, `find()`.
-   Destructuring and spread syntax.
-   Modules: CommonJS and ES modules.
-   Classes and basic OOP.
-   Promises and `async/await`.
-   `try`, `catch`, `finally`, and custom errors.
-   JSON and working with HTTP requests using `fetch()`.

**Practice:** Call a public test API, send JSON, and handle success and
error responses.

### Phase 2 --- Node.js and Express.js (Weeks 3--4)

Learn:

-   Node.js runtime and npm.
-   Project structure and `package.json`.
-   Express app setup.
-   Routes and controllers.
-   HTTP methods: GET, POST, PUT, PATCH, DELETE.
-   Request parameters, query strings, and request bodies.
-   Middleware.
-   Centralized error handling.
-   Environment variables with `.env`.
-   Input validation.

**Practice project:** Employee Management REST API.

### Phase 3 --- PostgreSQL (Week 5)

Learn:

-   Relational database basics.
-   Tables, data types, and constraints.
-   `SELECT`, `INSERT`, `UPDATE`, and `DELETE`.
-   Primary keys and foreign keys.
-   Joins and indexes.
-   One-to-many relationships.
-   Parameterized queries.
-   Connection pooling.
-   Transactions and migrations.

**Practice:** Store users, employees, and chat messages in PostgreSQL.

### Phase 4 --- API Security (Week 6)

Learn:

-   Authentication vs authorization.
-   Password hashing with bcrypt or Argon2.
-   JWT access tokens and expiration.
-   API-key handling for service-to-service access.
-   Role-based access control (RBAC).
-   Rate limiting.
-   CORS configuration.
-   Request validation and payload limits.
-   SQL injection prevention.
-   Secrets management and HTTPS.

**Practice:** Protect routes so only authenticated and authorized users
can access them.

### Phase 5 --- AI Fundamentals (Weeks 7--8)

Understand:

-   Artificial Intelligence, Machine Learning, and Deep Learning.
-   Large Language Models (LLMs).
-   Prompts, system instructions, and chat messages.
-   Tokens and context windows.
-   Temperature and model parameters.
-   Model APIs and local models.
-   Embeddings and semantic similarity.
-   Vector databases.
-   Retrieval-Augmented Generation (RAG).
-   Hallucinations and response evaluation.

**Practice:** Build a small Node.js script that sends a prompt to an AI
model and prints the response.

Possible model options:

-   Ollama for running supported models locally.
-   A hosted model provider API, subject to its privacy and data
    policies.

### Phase 6 --- Build the AI REST API (Weeks 9--10)

Create endpoints such as:

  Method   Endpoint                  Purpose
  -------- ------------------------- ---------------------------------------
  POST     `/api/auth/register`      Register a user (if needed)
  POST     `/api/auth/login`         Log in
  POST     `/api/ai/chat`            Send a question to the AI
  GET      `/api/ai/history`         Get the signed-in user's chat history
  POST     `/api/documents/upload`   Upload an approved document
  GET      `/api/documents`          List documents the user may access
  POST     `/api/ai/search`          Search authorized knowledge sources

For every endpoint, define:

-   Request body and validation rules.
-   Authentication requirements.
-   Authorization rules.
-   Success response format.
-   Error response format.
-   Logging and rate limits.

**Practice:** Connect the `/api/ai/chat` endpoint to a model and return
a structured JSON response.

### Phase 7 --- RAG and Company Knowledge (Weeks 9--10, then improve)

Learn and implement:

1.  Extract text from approved documents.
2.  Split text into smaller chunks.
3.  Generate embeddings for each chunk.
4.  Store embeddings and metadata in PostgreSQL with pgvector.
5.  Embed the employee's question.
6.  Retrieve relevant chunks while enforcing document permissions.
7.  Send the retrieved context and question to the LLM.
8.  Return an answer with source references.

**Practice:** Ask questions about a sample employee handbook and show
which document sections support the answer.

### Phase 8 --- Testing and Deployment (Weeks 11--12)

Learn:

-   Postman or an equivalent API client.
-   Unit and integration testing.
-   API documentation with Swagger / OpenAPI.
-   Git and GitHub.
-   Docker fundamentals.
-   Linux server basics.
-   Production environment variables.
-   Structured logs and monitoring.
-   Backups and database migrations.
-   Health checks and deployment.

**Practice:** Deploy a test version with sample data and verify its
security and reliability.

------------------------------------------------------------------------

## 3. Recommended Technology Stack

  Area                Technology
  ------------------- ----------------------------
  Language            JavaScript
  Runtime             Node.js
  Backend framework   Express.js
  Database            PostgreSQL
  Vector search       pgvector
  AI model            Ollama or a hosted LLM API
  AI orchestration    Optional: LangChain.js
  Authentication      JWT / secure session
  Password hashing    bcrypt or Argon2
  API testing         Postman
  API documentation   Swagger / OpenAPI
  Version control     Git and GitHub
  Deployment          Docker and Linux

Learn the fundamentals before adding an AI framework. You do not need
LangChain.js for your first model API integration.

## 4. Suggested Project Structure

``` text
company-ai-api/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── ai.routes.js
│   │   └── documents.routes.js
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── ai.controller.js
│   │   └── documents.controller.js
│   ├── services/
│   │   ├── ai.service.js
│   │   ├── embedding.service.js
│   │   └── retrieval.service.js
│   ├── middleware/
│   │   ├── authenticate.js
│   │   └── error-handler.js
│   ├── validators/
│   └── app.js
├── tests/
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

This is a suggested structure. Keep the first version smaller if needed.

## 5. First Milestone --- Create a Basic AI API

### Step 1: Create the project

``` bash
mkdir company-ai-api
cd company-ai-api
npm init -y
npm install express ollama dotenv
npm install --save-dev nodemon
```

### Step 2: Start a local model

Install Ollama from <https://ollama.com/>, then run:

``` bash
ollama pull llama3.2
ollama run llama3.2
```

Make sure the model is available locally before starting the API.

### Step 3: Create `server.js`

``` javascript
const express = require("express");
const ollama = require("ollama");

const app = express();

app.use(express.json({ limit: "1mb" }));

app.post("/api/ai/chat", async (req, res, next) => {
  try {
    const { question } = req.body;

    if (typeof question !== "string" || !question.trim()) {
      return res.status(400).json({
        success: false,
        message: "A question is required."
      });
    }

    const result = await ollama.chat({
      model: "llama3.2",
      messages: [
        {
          role: "user",
          content: question.trim()
        }
      ]
    });

    return res.json({
      success: true,
      answer: result.message.content
    });
  } catch (error) {
    next(error);
  }
});

app.use((error, req, res, next) => {
  console.error(error);

  res.status(500).json({
    success: false,
    message: "The AI service could not process the request."
  });
});

app.listen(3000, () => {
  console.log("AI API running at http://localhost:3000");
});
```

### Step 4: Run the server

``` bash
node server.js
```

### Step 5: Test with Postman

-   Method: `POST`
-   URL: `http://localhost:3000/api/ai/chat`
-   Header: `Content-Type: application/json`
-   Body type: raw JSON

``` json
{
  "question": "Explain what an API is in simple English."
}
```

Expected response shape:

``` json
{
  "success": true,
  "answer": "..."
}
```

The answer will be generated by the model, so its exact wording will
vary.

> This is a learning prototype, not a production-ready company API. Add
> authentication, authorization, rate limiting, stronger validation,
> timeouts, monitoring, and approved data controls before deployment.

## 6. Progress Checklist

-   [ ] Complete JavaScript fundamentals.
-   [ ] Understand HTTP and REST APIs.
-   [ ] Build an Express CRUD API.
-   [ ] Connect PostgreSQL.
-   [ ] Add authentication and authorization.
-   [ ] Call an AI model from Node.js.
-   [ ] Build the `/api/ai/chat` endpoint.
-   [ ] Save chat history.
-   [ ] Learn embeddings and vector search.
-   [ ] Build a basic RAG workflow.
-   [ ] Add document-level access controls.
-   [ ] Write API tests.
-   [ ] Document endpoints with OpenAPI.
-   [ ] Containerize and deploy a test version.

## 7. Learning Resources

-   JavaScript: https://developer.mozilla.org/en-US/docs/Web/JavaScript
-   Node.js: https://nodejs.org/en/learn
-   Express.js: https://expressjs.com/
-   PostgreSQL: https://www.postgresql.org/docs/
-   Ollama: https://ollama.com/
-   OpenAI API documentation: https://platform.openai.com/docs
-   LangChain.js: https://js.langchain.com/
-   pgvector: https://github.com/pgvector/pgvector
-   Postman learning: https://learning.postman.com/
-   Docker: https://docs.docker.com/

## 8. Important Advice

Follow the learning order:

**JavaScript → Node.js → Express.js → REST API → PostgreSQL → Security →
AI Integration → RAG → Testing → Deployment**

Build small projects at each stage instead of only watching tutorials.
Start with fake or public data. Get company approval before using
internal documents, employee information, credentials, databases, or
production systems.

**Final target:** A documented, tested, secure AI REST API that
authorized applications can call.
