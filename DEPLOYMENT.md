# Deployment Instructions for AptitudePro

AptitudePro is a full-stack Progressive Web App (PWA) with a React (Vite) frontend and a Node.js/Express backend. To deploy it and generate public LIVE URLs, follow these steps:

## Step 1: Push Code to GitHub
First, you need to push your local repository to a new remote GitHub repository.
1. Create a new empty repository on GitHub (`aptitude-pro`).
2. Run these commands locally in `/Users/shrishethra/Desktop/mobileapp`:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of AptitudePro"
   git remote add origin https://github.com/YOUR_USERNAME/aptitude-pro.git
   git push -u origin main
   ```

## Step 2: Deploy Backend to Render.com ☁️
Render offers a free tier for Node.js backends.

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and set up a database. Get your connection string (`MONGO_URI`).
2. Create an account at [Render](https://render.com/).
3. Connect your GitHub account and click **New -> Web Service**.
4. Select your `aptitude-pro` repository.
5. In the configuration:
   - **Name**: `aptitudepro-backend`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
6. Under **Advanced**, add Environment Variables:
   - `MONGO_URI`: *Paste your MongoDB connection string*
   - `JWT_SECRET`: *Any random string, e.g., secret123*
7. Click **Create Web Service**. Render will generate a LIVE URL (e.g., `https://aptitudepro-backend-abcd.onrender.com`).
8. Copy this backend URL.

## Step 3: Connect Frontend to Backend 🔗
Before deploying the frontend, tell it where the backend URL is.
1. Open the `/Users/shrishethra/Desktop/mobileapp/frontend/.env` file.
2. Add your Live Backend URL:
   ```env
   VITE_API_URL=https://aptitudepro-backend-abcd.onrender.com/api
   ```
3. Commit and push the change to GitHub:
   ```bash
   git add frontend/.env
   git commit -m "Add API URL"
   git push
   ```

## Step 4: Deploy Frontend to Vercel ▲
Vercel is the optimal host for Vite/React applications.

1. Create a free account at [Vercel](https://vercel.com).
2. Click **Add New -> Project** and connect your GitHub.
3. Import your `aptitude-pro` repository.
4. In the Project configuration:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - The Build and Output settings will auto-fill (`npm run build`, `dist`).
5. Click **Deploy**. Vercel will install dependencies, build the PWA, and generate a LIVE URL (e.g., `https://aptitude-pro.vercel.app`).

## Step 5: Test and "Add to Home Screen" 📱
1. Open your new Vercel LIVE link on Google Chrome on your iOS/Android phone.
2. Wait a few seconds for the PWA manifest to load.
3. Tap the Share button (iOS) or the three-dots menu (Android) and select **"Add to Home Screen"**.
4. You will now have the AptitudePro app icon on your device launcher. It will open without Safari/Chrome browser framing, fully behaving like a native mobile app!

---
*Note: Before you take the quizzes locally, don't forget to run `http://localhost:5000/api/seed` (or your live equivalent) once, to seed the initial mock questions into your database.*
