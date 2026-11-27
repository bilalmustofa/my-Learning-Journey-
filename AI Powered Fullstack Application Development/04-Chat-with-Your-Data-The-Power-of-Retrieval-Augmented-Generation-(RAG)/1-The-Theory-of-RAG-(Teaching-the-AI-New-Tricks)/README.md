# 🚀 Teaching the AI New Tricks — RAG Theory & Pipeline

<p align="center">
  <img src="https://img.shields.io/badge/AI-RAG-purple?style=for-the-badge" alt="RAG"/>
  <img src="https://img.shields.io/badge/LLM-Large%20Language%20Models-blue?style=for-the-badge" alt="LLM"/>
  <img src="https://img.shields.io/badge/Week-04-orange?style=for-the-badge" alt="Week 4"/>
  <img src="https://img.shields.io/badge/Status-Completed-success?style=for-the-badge" alt="Completed"/>
</p>

## 📖 Overview

This lesson explores **Retrieval-Augmented Generation (RAG)** and how it enables AI applications to retrieve external information and generate more accurate, context-aware responses.

It explains the limitations of traditional Large Language Models (LLMs), the importance of external knowledge retrieval, and the complete RAG pipeline.

The main objective is to understand how to connect AI models with private documents, databases, and frequently updated information without retraining the model.

---

## 🧠 1. Understanding the Problem with Traditional LLMs

Traditional LLMs have limitations when working with new or private information.

### Knowledge Cutoff

An LLM only knows information available in its training data.

For example, it may not know about a newly published course schedule or recently updated information.

### Private Information

An LLM cannot automatically access private documents, company policies, internal databases, or application-specific information.

### Two Common Problems

| Problem | Description |
|---|---|
| Knowledge Limitation | The model does not know newly created information. |
| Private Data Limitation | The model cannot automatically access private information. |

These limitations can lead to two possible outcomes:

- **I Don't Know:** The model cannot provide the requested information.
- **Hallucination:** The model generates an answer that sounds correct but is inaccurate.

---

## 🔍 2. What Is RAG?

**RAG stands for Retrieval-Augmented Generation.**

It combines three important concepts:

| Component | Description |
|---|---|
| Retrieval | Finds relevant information from external sources. |
| Augmented | Adds retrieved information to the prompt. |
| Generation | Uses an LLM to generate the final response. |

### How RAG Works

1. A user submits a question.
2. The system searches its knowledge base.
3. Relevant information is retrieved.
4. Retrieved information is added to the prompt.
5. The LLM generates an answer using the provided context.

### Key Advantage

RAG allows AI applications to use updated and private information without requiring the model to be retrained whenever the data changes.

---

## ⚖️ 3. RAG vs Fine-Tuning vs Context Stuffing

| Approach | How It Works | Main Limitation |
|---|---|---|
| Fine-Tuning | Adapts a model using additional training data. | Expensive and inconvenient for frequently changing facts. |
| Context Stuffing | Sends large amounts of information directly into the prompt. | High token usage and context window limitations. |
| RAG | Retrieves only relevant information before generating an answer. | Requires a retrieval pipeline. |

RAG is particularly useful when an application needs access to frequently changing or private information.

---

## 📚 4. Core RAG Concepts

### Context Window

The maximum amount of information an LLM can process in a single request.

### Context Stuffing

The process of inserting retrieved information directly into the prompt before sending it to the LLM.

### Hallucination Prevention

Instructing the model to answer only from the provided context and admit when the information is unavailable.

**Example System Prompt:**

```text
You are an AI assistant.

Answer the user's question using only the
context provided below.

If the answer is not available in the context,
say "I do not know".

Do not use outside knowledge.