# 🤝 SkillSwap — Local Skill Exchange Platform

> **Teach what you know. Learn what you love. No money involved.**

SkillSwap is a full-stack community web platform where people can exchange skills with each other — completely free. Teach guitar, learn Python. Share cooking recipes, gain photography skills. Connect with people in your city!

---

## 🌟 Features

- 🔐 **User Authentication** — Secure JWT-based register & login
- 👤 **User Profiles** — Bio, city, contact info, availability status
- 🎓 **Skill Management** — Add teaching & learning skills with categories
- 🔍 **Smart Search** — Search users by skill, name, or city
- 🏷️ **Category Filters** — Browse by Tech, Music, Arts, Cooking, Language, Sports & more
- 🤝 **Connect Feature** — View contact info and reach out directly
- 🌙 **Modern Dark UI** — Glassmorphism design with smooth animations
- 📱 **Fully Responsive** — Works on mobile, tablet, and desktop

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Backend** | Node.js + Express.js |
| **Database** | MongoDB + Mongoose |
| **Authentication** | JWT + bcrypt |
| **Frontend** | HTML5 + CSS3 + Vanilla JavaScript |
| **Design** | Glassmorphism + Dark Theme |

---

## 📁 Project Structure

```
skill-exchange/
├── backend/
│   ├── server.js           # Express server entry point
│   ├── package.json        # Backend dependencies
│   ├── .env.example        # Environment variable template
│   ├── models/
│   │   └── User.js         # MongoDB User schema
│   ├── routes/
│   │   ├── auth.js         # Register & Login routes
│   │   └── users.js        # User CRUD routes
│   └── middleware/
│       └── auth.js         # JWT verification middleware
│
├── frontend/
│   ├── index.html          # Landing page
│   ├── login.html          # Login / Register page
│   ├── dashboard.html      # Browse community page
│   ├── profile.html        # User profile management
│   ├── css/
│   │   └── style.css       # Complete stylesheet
│   └── js/
│       ├── api.js          # API helper functions
│       ├── auth.js         # Auth page logic
│       ├── dashboard.js    # Dashboard logic
│       └── profile.js      # Profile page logic
│
├── .gitignore
└── README.md
```

---

## ⚙️ Setup & Installation

### Prerequisites
- [Node.js](https://nodejs.org/) v16 or higher
- [MongoDB](https://www.mongodb.com/) (local or [MongoDB Atlas](https://www.mongodb.com/atlas) free tier)

### Step 1: Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/skill-exchange.git
cd skill-exchange
```

### Step 2: Setup Backend
```bash
cd backend
npm install
```

### Step 3: Configure Environment
```bash
# Copy the example env file
cp .env.example .env

# Edit .env and add your MongoDB URI
# MONGO_URI=mongodb://localhost:27017/skillexchange
# JWT_SECRET=your_secret_key_here
```

### Step 4: Start the Backend Server
```bash
npm run dev
# Server runs on http://localhost:5000
```

### Step 5: Open the Frontend
Open `frontend/index.html` in your browser directly.

> **Note:** For the API to work, make sure the backend is running on port 5000.

---

## 🌐 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |

### Users
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/users` | No | Get all users (with search/filter) |
| GET | `/api/users/:id` | No | Get user by ID |
| GET | `/api/users/me` | ✅ Yes | Get current user profile |
| PUT | `/api/users/profile` | ✅ Yes | Update profile & skills |

---

## 📸 Screenshots

### 🏠 Landing Page
Modern hero with floating skill cards, how-it-works section, and category grid.

### 🔐 Auth Page
Clean two-panel login/register with toggle tabs.

### 📋 Dashboard
Grid of user cards with search bar and category filter chips.

### 👤 Profile Page
Full profile management with teach/learn skills and edit modals.

---

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first.

---

## 📄 License

MIT License — Free to use and modify.

---

## 👨‍💻 Author

Built with ❤️ as a community project to help people share knowledge freely.

[![GitHub](https://img.shields.io/badge/GitHub-SkillSwap-7c3aed?style=for-the-badge&logo=github)](https://github.com/YOUR_USERNAME/skill-exchange)
