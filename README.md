# 🎨 AuraCanvas – Art Gallery Portfolio

AuraCanvas is a **full-stack art portfolio web application** that allows artists to showcase their artwork, upload new creations, and explore different art categories.  
It provides a visually appealing platform for artists and art enthusiasts, featuring user authentication, gallery display, and upload functionality — all in a modern, elegant design.

---

## 🚀 Features

### 🖼️ Frontend
- Built using **React.js**, **Vite**, and **TailwindCSS**
- Elegant and responsive **UI/UX design**
- Functional pages:
  - Login and Signup
  - Home
  - Gallery (preloaded with sample art)
  - Upload Art
  - About and Contact
- **Dark/Light mode toggle**
- Smooth navigation using **React Router**
- Interactive gallery with filters and lightbox view

### ⚙️ Backend
- Built with **Node.js** and **Express.js**
- Secure user authentication with **JWT & bcrypt**
- RESTful APIs for login, signup, and artwork upload
- Supports connection with **MongoDB** or **SQLite**
- Handles art upload details and retrieval

---
SIT_FINAL_SUBMISSION/
│
├── FRONTEND/
│ ├── src/
│ │ ├── pages/
│ │ │ ├── Home.jsx
│ │ │ ├── Login.jsx
│ │ │ ├── Signup.jsx
│ │ │ ├── UploadArt.jsx
│ │ │ └── Gallery.jsx
│ │ ├── components/
│ │ │ └── Lightbox.jsx
│ │ ├── context/
│ │ │ └── AuthContext.jsx
│ │ └── main.jsx
│ ├── package.json
│ ├── vite.config.js
│ └── tailwind.config.js
│
├── BACKEND/
│ ├── server.js
│ ├── routes/
│ │ ├── authRoutes.js
│ │ └── uploadRoutes.js
│ ├── models/
│ │ └── userModel.js
│ ├── controllers/
│ │ ├── authController.js
│ │ └── uploadController.js
│ ├── package.json
│ └── .env
│
└── README.md


---

## 💡 Tech Stack

| Layer | Technology |
|--------|-------------|
| Frontend | React.js, Vite, TailwindCSS |
| Backend | Node.js, Express.js |
| Database | MongoDB / SQLite |
| Styling | Tailwind CSS + Lucide Icons |
| Version Control | Git & GitHub |
| Hosting (Optional) | GitHub Pages / Render |

---

