# Verbal Autopsy App - Deployment Instructions

## ✅ Setup Complete

The Verbal Autopsy App has been scaffolded and built successfully. The project is in the `verbal-autopsy-app` directory.

### What's been done:
- ✅ Vite + React project scaffolded
- ✅ React component configured in `src/App.jsx`
- ✅ Vite configured for GitHub Pages base path (`/verbal-autopsy-app/`)
- ✅ `gh-pages` package installed
- ✅ Deploy scripts added to `package.json`
- ✅ Project builds successfully (`dist/` folder generated)
- ✅ Git repository initialized

## 📋 Next Steps: Deploy to GitHub

### 1. Create a GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. **Repository name**: `verbal-autopsy-app`
3. **Description**: (optional) "Verbal Autopsy Demo Application"
4. **Public** (required for GitHub Pages to work)
5. **Initialize with**: Nothing (skip, we have code already)
6. Click **Create repository**

### 2. Connect Local Repository to GitHub

After creating the repository, run these commands in the `verbal-autopsy-app` directory:

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/verbal-autopsy-app.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

### 3. Deploy the App

```bash
npm run deploy
```

This will:
- Build the production version (`npm run build`)
- Deploy to the `gh-pages` branch on GitHub

### 4. Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under "Source", select **Deploy from a branch**
4. Choose branch: `gh-pages`
5. Choose folder: `/ (root)`
6. Click **Save**

### 5. View Your App

Your app will be live at:
```
https://YOUR_USERNAME.github.io/verbal-autopsy-app/
```

(Give it 1-2 minutes to deploy)

## 🔄 Updating the App

After making changes to the code:

```bash
git add .
git commit -m "Your commit message"
git push
npm run deploy
```

The `npm run deploy` command will automatically rebuild and push updates to GitHub Pages.

## 📁 Project Structure

```
verbal-autopsy-app/
├── src/
│   ├── App.jsx                 # Main Verbal Autopsy component
│   ├── main.jsx                # React entry point
│   └── assets/
├── vite.config.js              # Vite configuration with GitHub Pages base
├── package.json                # Dependencies and scripts
├── index.html                  # HTML template
└── public/                      # Static assets
```

## 🛠️ Development

To work on the app locally:

```bash
npm run dev
```

This starts a development server at `http://localhost:5173` with hot module reloading.

## ❓ Troubleshooting

- **Blank page after deployment?** Check that the base path in `vite.config.js` matches your repository name
- **Build errors?** Try `npm install` to ensure all dependencies are installed
- **Changes not showing?** Clear browser cache or hard refresh (Ctrl+Shift+R)
