# Aditya Vishwakarma — Portfolio Frontend

A deployable static frontend structured cleanly for **Render Static Site**, **Netlify**, **Vercel**, or **GitHub Pages**.

## Folder Structure
```text
portfolio-frontend/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── config.js     # Set your live backend API_BASE_URL here
│   └── app.js
├── assets/
│   └── adityafinal.jpg  # Place your portrait image here
└── README.md
```

## Setup Before Deploying
1. Copy your photo `adityafinal.jpg` into the `assets/` folder.
2. Open `js/config.js` and update `API_BASE_URL` to your live Render backend URL (e.g. `https://aditya-portfolio-backend.onrender.com/api`).

## Deploy on Render (Static Site)
1. Push the `portfolio-frontend` folder to a GitHub repository.
2. Go to **dashboard.render.com → New + → Static Site**.
3. Connect the repository.
4. Set:
   - **Build Command:** *(leave blank)*
   - **Publish Directory:** `.`
5. Click **Create Static Site**.
