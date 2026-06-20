# 🚀 AI-Powered Text-to-SQL Backend

A robust, AI-driven backend service built with **NestJS** and **LangChain**. This API translates natural language questions into executable PostgreSQL queries, runs them against a live database, and returns the accurate data results.

## 🛠 Tech Stack
* **Framework:** NestJS (TypeScript)
* **AI & Orchestration:** LangChain, OpenAI (`gpt-4o-mini`)
* **Database:** PostgreSQL (Dockerized)
* **ORM:** TypeORM

## ✨ Features
* **Dynamic Schema Extraction:** Automatically reads the live database schema (tables, columns, data types).
* **Text-to-SQL Pipeline:** Uses LangChain to inject the schema and user query into a prompt, generating accurate SQL.
* **Safe Execution:** Directly queries the local PostgreSQL database and returns the structured JSON output.

## 🚀 Getting Started

### 1. Prerequisites
* Node.js & npm installed
* PostgreSQL database running (e.g., via Docker)

### 2. Installation
```bash
npm install
```

### 3. Environment Variables
OPENAI_API_KEY=sk-proj-your-api-key-here

### 4. Running the Application
npm run start:dev

### 5. Example Usage
POST http://localhost:3000/database-analyzer/query

Request Body:
{
  "question": "Which customer spent the most money on our website?"
}

Response:
{
  "success": true,
  "question": "Which customer spent the most money on our website?",
  "result": [
    {
      "name": "Emma",
      "nachname": "Watson",
      "total_spent": 1499.5
    }
  ]
}




