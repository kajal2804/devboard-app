# 🛠 DevBoard — Developer Task Tracker

> A full-stack MERN Kanban board built for developers to track tasks by tech stack, priority, and status. Dark-themed, fast, and built with the exact tools it helps you manage.

<img width="1068" height="640" alt="image" src="https://github.com/user-attachments/assets/fec4824e-e9c0-412a-9ea0-bcdba38fde28" />

## 🌟 Why DevBoard?

Every developer needs a place to track what they're building. DevBoard is a Kanban-style task manager specifically designed for dev workflows — with tech stack tags, priority levels, and a clean dark UI that doesn't get in the way.

Built entirely with the MERN stack, DevBoard is also a live demonstration of the tech it helps you track.

---

## ✨ Features

- 📋 **Kanban Board** — Three columns: To Do, In Progress, Done
- 🏷 **Tech Tags** — Tag tasks with React, Node.js, MongoDB, Express, Git, API, Bug and more
- 🔴 **Priority Levels** — Low, Medium, High with colour-coded indicators
- 📅 **Due Dates** — Set deadlines for each task
- 🔍 **Filter by Tag** — Filter the entire board by tech stack instantly
- ⚡ **Status Updates** — Move tasks between columns with one click
- 🗑 **Delete Tasks** — Clean up completed or cancelled work
- 🌙 **Dark Theme** — Easy on the eyes during long coding sessions

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js, CSS3 |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| HTTP Client | Axios |
| Tools | Git, GitHub, Postman, VS Code, nodemon |

---

## 📁 Project Structure

```
devboard/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   └── Task.js          # MongoDB schema with validation
│   │   ├── routes/
│   │   │   └── tasks.js         # REST API endpoints
│   │   └── index.js             # Express server entry point
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── App.js               # Main React Kanban component
    │   └── App.css              # Dark theme styling
    ├── public/
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v22 LTS
- MongoDB Atlas account (free tier)
- Git

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/devboard-app.git
cd devboard-app
```

### 2. Set up the Backend
```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
```
PORT=5002
MONGO_URI=your_mongodb_connection_string_here
```

Start the backend:
```bash
npm run dev
```
✅ You should see: `MongoDB connected` and `DevBoard API on http://localhost:5002`

### 3. Set up the Frontend
Open a new terminal:
```bash
cd frontend
npm install
npm start
```
✅ Browser opens at `http://localhost:3000`

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks (filter by ?status=todo&tag=React&priority=high) |
| GET | `/api/tasks/:id` | Get single task |
| POST | `/api/tasks` | Create new task |
| PATCH | `/api/tasks/:id/status` | Update task status only |
| PUT | `/api/tasks/:id` | Full task update |
| DELETE | `/api/tasks/:id` | Delete task |

### Sample POST /api/tasks
```json
{
  "title": "Build login page",
  "description": "Create JWT auth with React form",
  "priority": "high",
  "techTags": ["React", "Node.js", "MongoDB"],
  "dueDate": "2026-05-20"
}
```

### Sample PATCH /api/tasks/:id/status
```json
{
  "status": "in-progress"
}
```

### Sample Response
```json
{
  "success": true,
  "data": {
    "_id": "64f1a2b3c4d5e6f7a8b9c0d1",
    "title": "Build login page",
    "status": "in-progress",
    "priority": "high",
    "techTags": ["React", "Node.js", "MongoDB"],
    "dueDate": "2026-05-20T00:00:00.000Z",
    "createdAt": "2026-05-14T10:30:00.000Z"
  }
}
```

---

## 🧠 Key Technical Decisions

**Why a separate PATCH endpoint for status?**
Following REST best practices — a full PUT replaces the entire resource, but moving a task between Kanban columns only changes one field. A dedicated PATCH `/status` endpoint is more semantic, faster, and prevents accidental data loss from partial updates.

**Why tech tags as an enum?**
Constraining tags to a predefined set keeps the data consistent and makes filtering reliable. Free-text tags would make filtering messy and introduce duplicates like "reactjs" vs "React" vs "react.js".

**Why no authentication?**
DevBoard is designed as a personal local tool — like a dev notebook. Adding auth would add complexity without value for a single-user task tracker. This is a deliberate scope decision, not an oversight.

---

## 🌐 Deployment

| Service | Platform |
|---------|----------|
| Backend | [Render.com](https://render.com) (free tier) |
| Frontend | Github pages |
| Database | MongoDB Atlas (free M0 tier) |

---

## 👩‍💻 Author

**Kajal Mudaliar**
- GitHub: [@kajal-mudaliar](https://github.com/kajal2804)
- LinkedIn: [linkedin.com/in/kajal-mudaliar](https://linkedin.com/in/kajal-mudaliar)

---

## 📄 License

MIT License — feel free to use, modify, and distribute.

---

> *"Built with the MERN stack. Tracks the MERN stack. It eats its own dog food."*
