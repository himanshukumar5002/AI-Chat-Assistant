# AI-Powered Chat Application

An elegant, real-time AI Chat Application designed with a premium monochrome dark theme. The project is split into a clean **React + Vite** frontend and a **Node.js / Express** backend, featuring secure authentication, real-time communication via WebSockets, and OpenAI integration.

---

## 🚀 Features

- **Premium Dark Design**: Sleek monochrome (black, white, and grey shades) interface with smooth animations and responsive layouts.
- **Vite + React SPA**: Modern Single Page Application (SPA) frontend with state-based routing.
- **Real-Time Messaging**: Real-time message streaming powered by **Socket.io** with an interactive typing indicator.
- **OpenAI Integration**: Powered by OpenAI's `gpt-4o-mini` model for fast, accurate AI assistant responses.
- **Secure Authentication**: User sign-up, sign-in, and log-out backed by JWT cookie verification and hashed passwords (`bcryptjs`).
- **Command Delegation**: Easily run the application scripts from any folder inside the workspace.

---

## 📁 Directory Structure

```text
cohort-project/
├── backend/
│   ├── src/
│   │   ├── controllers/      # Request handlers (auth, sessions)
│   │   ├── db/               # MongoDB configuration
│   │   ├── middleware/       # JWT auth checkers
│   │   ├── models/           # Mongoose schemas
│   │   ├── routes/           # Express API endpoints
│   │   ├── services/         # OpenAI integration service
│   │   └── socket/           # WebSocket socket connections
│   ├── .env                  # Configuration keys (Database URI & OpenAI Key)
│   ├── package.json          # Backend dependencies
│   └── server.js             # HTTP/Socket.io boot entrypoint
├── frontend/
│   ├── src/
│   │   ├── components/       # App view components (Chat, Login, Register)
│   │   ├── App.jsx           # Main client router
│   │   └── index.css         # Dark theme styling tokens
│   ├── package.json          # Frontend dependencies & proxies
│   └── vite.config.js        # Proxy configurations for /socket.io and /auth
├── package.json              # Workspace command director
└── README.md                 # Project description
```

---

## 🛠️ Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- [MongoDB](https://www.mongodb.com/) (Local instance or MongoDB Atlas Connection URI)
- [OpenAI API Key](https://platform.openai.com/)

### 1. Clone & Configure Environment Variables
In the `backend/` directory, create a `.env` file containing the following variables:
```env
MONGO_URI=your_mongodb_connection_uri
JWT_SECRET=your_jwt_secret_key
OPENAI_API_KEY=your_openai_api_key
```

### 2. Install Dependencies
Run npm installation at the project root folder. The workspace is set up to build dependencies automatically:
```bash
npm install
```

---

## 💻 Running the Application

To start development servers, open **two terminal windows**:

### Terminal 1: Backend Server
Navigate to the `backend/` directory and start the server:
```bash
cd backend
npm start
```
*Port: `http://localhost:3000`*

### Terminal 2: Frontend Vite Server
Navigate to the `frontend/` directory and start the Vite server:
```bash
cd frontend
npm run dev
```
*Port: `http://localhost:5173`*

Once both terminals are running, open your browser and navigate to **`http://localhost:5173`**.
