# 🐦 Twitter Clone

A Twitter-inspired fully responsive frontend social media application built with React, Tailwind CSS, and mock API support.
This project features posting tweets, liking posts, light/dark mode toggle, search feature, trending hashtags sidebar, profile customization and client-side navigation.

## 🌐 Deployment (GitHub Pages)

Project is deployed at: 

## 📸 Screenshots
<img width="2596" height="3400" alt="twitter_home_dark" src="https://github.com/user-attachments/assets/3490b176-64ac-43f5-9f9b-c7c67c6439c1" />
<img width="2596" height="3400" alt="twitter_home_light" src="https://github.com/user-attachments/assets/81845d5a-85cd-4456-86dc-d18e097011fa" />
<img width="2596" height="2212" alt="search" src="https://github.com/user-attachments/assets/472505bd-3088-462b-b878-613205fd1ac6" />
<img width="2596" height="2844" alt="profile" src="https://github.com/user-attachments/assets/c3229041-a2b3-47a9-a00a-83b7df21037b" />
<img width="2596" height="3728" alt="edit_profile" src="https://github.com/user-attachments/assets/0b2db14d-e8f0-46dd-bed7-2aee04f6c21a" />

## 📌 Features

- Post tweets
- Like posts
- Light & Dark theme toggle
- Trending hashtags detection
- Responsive UI (desktop & mobile)
- Mock API integration for development
- Navigation: Home & Profile
- Search functinality
- Profile customization

---

## 📦 Tech Stack

- React
- Vite
- React Router DOM
- CSS / Tailwind
- JSON Server for mock backend API
- gh-pages for deployment

## 🛠️ Setup & Installation

### 1️⃣ Clone the repo

```bash
git clone https://github.com/mohdkamran-khan/Twitter_Clone.git
cd Twitter_Clone
```

### 2️⃣ Navigate to the repo:

```bash
cd Twitter_Clone
```

### 3️⃣ Install Dependencies:

```bash
npm install
```

### 4️⃣ Start mock API server

```bash
npm run server
```

### 5️⃣ Start Development Server:

```bash
npm run dev
```

Your app should now be running at http://localhost:5173.

### 🧠 How It Works

- The mock API (JSON Server) provides a simple backend (mock.json) with posts.

- Posts are displayed in reverse order on the Home page.

- Liking a post updates the mock API data.

- Trending hashtags are derived from post content and updated automatically.

- Theme selection persists in local storage and toggles UI across light/dark.

## 📂 Project Structure

```pgsql
Twitter_Clone/
├── index.html
├── mock.json
├── package.json
├── tailwind.config.js
├── src/
│   ├── api/
│   │   └── service.js
│   ├── components/
│   │   ├── CreatePost.jsx
│   │   ├── Post.jsx
│   │   └── Trending.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Explore.jsx
│   │   └── Profile.jsx
│   ├── ThemeContext.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
└── ...
```

## 📧 Contributing

Contributions are welcome. If you want to contribute:

1. Fork the repo
2. Create a feature branch `git checkout -b feature/your-feature`
3. Commit your changes `git commit -m "feat: add ..."`
4. Push and open a pull request

## 📄 License

```
This project is open-source and available under the [MIT License]
```

## 👨🏻‍💻 Author

Mohd Kamran Khan | You can reach me at: [mohdkamrankhan.dev@gmail.com]

🌐 **Portfolio:** [mohdkamran-khan.github.io/KAMRAN-portfolio](https://mohdkamran-khan.github.io/KAMRAN-portfolio/) 

---
