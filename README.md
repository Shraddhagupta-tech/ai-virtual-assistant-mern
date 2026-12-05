
# Virtual Code AI – Intelligent Virtual Assistant

An AI-powered virtual assistant platform built with the **MERN stack**, integrating the **Groq API** to deliver personalized AI conversations through voice.

Virtual Code AI enables users to create and customize multiple AI assistants, define their personalities, interact through voice or text, and execute everyday actions using natural language commands.

## Demo

- **Video Demonstration:** https://youtu.be/HjOu0GRa_Mo

## Key Features

- **User Authentication:** Secure user registration and login with personalized user accounts.
- **Custom AI Assistants:** Create personalized virtual assistants with custom names and predefined avatar images.
- **AI-Powered Conversations:** Context-aware conversations powered by the Groq API.
- **Voice Interaction:** Communicate with assistants using voice input and spoken AI responses.
-  **Language Support:** Supports both Hindi and English, allowing users to communicate in either language.
- **Conversation History:** Persist and retrieve previous conversations.
- **Smart Actions:** Execute commands such as opening websites, searching Google, and playing YouTube videos.
- **Personalized Responses:** Configure assistant-specific instructions to influence response behavior.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Database Management | MongoDB Compass |
| AI Integration | Groq API |
| Communication | REST APIs |
| Voice Capabilities | Browser-based speech recognition and speech synthesis |

## Application Architecture

The application follows a client-server architecture with a React frontend communicating with a Node.js and Express backend through REST APIs.

- **Frontend:** Handles user authentication, assistant creation, conversation interfaces, and voice interactions.
- **Backend:** Manages application logic, API requests, authentication, assistant configuration, and conversation operations.
- **Database:** MongoDB stores user information, assistant configurations, and conversation data.
- **AI Layer:** Groq API processes conversational requests and generates AI responses based on assistant-specific instructions.

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB Community Server
- MongoDB Compass
- Groq API key

### 1. Clone the Repository

```bash
git clone https://github.com/Shraddhagupta-tech/ai-virtual-assistant-mern
```

### 2. Install Dependencies

Install frontend dependencies:

```bash
cd frontend
npm install
```

Install backend dependencies:

```bash
cd backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGODB_URL=mongodb://127.0.0.1:27017/ai-virtual-assistent
JWT_SECRET=your_jwt_secret
GROQ_API_KEY=your_groq_api_key
```

### 4. Start the Application

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend in a separate terminal:

```bash
cd frontend
npm run dev
```

Open the frontend URL displayed in your terminal to access the application.
Ensure your local MongoDB server is running before starting the backend.

## Technical Highlights

- Integrated an external LLM API (Groq) into a full-stack application.
- Combined text-based AI interactions with voice input and speech synthesis.
- Developed persistent conversation management using MongoDB.
- Connected natural language commands with browser-based actions.
- Built an end-to-end application covering frontend development, backend APIs, database operations, and AI integration.

## Project Customizations

The implementation uses a few technology choices tailored to the project:

- **Groq API:** Used for AI response generation instead of Gemini.
- **Local MongoDB:** Uses a locally hosted MongoDB database managed through MongoDB Compass.
- **Predefined Avatars:** Provides a built-in collection of assistant images rather than custom image uploads through Cloudinary.

## Author

**Shraddha Gupta**

- **GitHub:** https://github.com/Shraddhagupta-tech
- **LinkedIn:** https://www.linkedin.com/in/shraddha-gupta-tech/

---

*Built with React, Node.js, Express, MongoDB, and Groq API.*
