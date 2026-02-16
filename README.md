# 📝 Task Management Application

A full-stack MERN application for managing tasks with user authentication and Redux state management.

## ✨ Features

- 🔐 User Authentication (Register/Login)
- ✅ Create, Read, Update, Delete Tasks
- 🔄 Mark tasks as Complete/Incomplete
- 🎯 Filter tasks (All/Completed/Pending)
- 📊 Dashboard with task statistics
- 🔒 Protected routes with JWT

## 🚀 Tech Stack

**Frontend:**
- React.js
- Redux Toolkit
- React Router DOM
- Axios
- Tailwind CSS
- Vite

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Bcrypt.js

## 📦 Installation

### Prerequisites
- Node.js (v14+)
- MongoDB

### Setup

1. **Clone Repository**
```bash
git clone https://github.com/yourusername/task-management.git
cd Task-Management
```

2. **Backend Setup**
```bash
cd server
npm install
```

Create `.env` in server folder:
```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

Start server:
```bash
npm run dev
```

3. **Frontend Setup**
```bash
cd client
npm install
npm run dev
```

Access app at: `http://localhost:5173`

## 🗂️ Project Structure
```
Task-Management/
├── client/                    # Frontend React App
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   └── App.jsx
│   └── package.json
│
├── server/                    # Backend Node.js App
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
└── README.md                  
```

## 📡 API Endpoints

### Auth
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user

### Tasks (Protected)
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `PATCH /api/tasks/:id/status` - Update status

## 🗄️ Database Schema

**User:** name, email, password, createdAt

**Task:** title, description, status, userId, createdAt

## 🎯 How to Use

1. Register/Login
2. View dashboard
3. Add/Edit/Delete tasks
4. Filter by status
5. Mark complete/incomplete

## 🚀 Deployment

**Frontend:** Vercel/Netlify
**Backend:** Render/Railway/Heroku
**Database:** MongoDB Atlas

## 👨‍💻 Author

Your Name
- GitHub: [@Anija Jamra](https://github.com/anijajamra)

---

Built with ❤️ using MERN Stack
```

