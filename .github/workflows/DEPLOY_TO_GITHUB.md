# Deploy MythosLab to GitHub

This guide will walk you through pushing your MythosLab application to GitHub and optionally deploying it with GitHub Pages.

## Prerequisites

- Git installed on your computer
- GitHub account created
- Terminal/Command Prompt access

---

## Step 1: Initialize Git Repository

Open your terminal/PowerShell in the MythosLab directory and run:

```powershell
cd "C:\Users\marlina trisia\Downloads\CODES\mythos_lab"
git init
```

This creates a new Git repository in your project folder.

---

## Step 2: Create .gitignore File

Create a `.gitignore` file to exclude unnecessary files:

```powershell
# This file is already created for you in the project
# It excludes node_modules, system files, etc.
```

---

## Step 3: Add All Files to Git

Stage all your project files:

```powershell
git add .
```

---

## Step 4: Create Initial Commit

Commit your files with a message:

```powershell
git commit -m "Initial commit: MythosLab storytelling platform"
```

---

## Step 5: Create GitHub Repository

1. Go to [GitHub.com](https://github.com)
2. Click the **"+"** icon in the top-right corner
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name**: `mythos-lab` (or your preferred name)
   - **Description**: "A storytelling platform where ideas are tested, narratives are refined, and meaning is deliberately constructed."
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **"Create repository"**

---

## Step 6: Link Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these:

```powershell
# Replace YOUR_USERNAME with your actual GitHub username
# Replace REPO_NAME with your repository name (e.g., mythos-lab)

git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git branch -M main
```

**Example:**
```powershell
git remote add origin https://github.com/bambanghutagalung/mythos-lab.git
git branch -M main
```

---

## Step 7: Push to GitHub

Push your code to GitHub:

```powershell
git push -u origin main
```

You may be prompted to enter your GitHub credentials:
- **Username**: Your GitHub username
- **Password**: Use a **Personal Access Token** (not your account password)

### How to Create a Personal Access Token:
1. Go to GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Give it a name (e.g., "MythosLab")
4. Select scopes: Check `repo` (full control of private repositories)
5. Click "Generate token"
6. **Copy the token immediately** (you won't see it again!)
7. Use this token as your password when pushing

---

## Step 8: Verify Upload

1. Go to your GitHub repository page
2. Refresh the page
3. You should see all your files uploaded!

---

## Optional: Deploy with GitHub Pages

To make your app accessible online:

### Method 1: Via GitHub Settings

1. Go to your repository on GitHub
2. Click **Settings** tab
3. Scroll down to **Pages** section (left sidebar)
4. Under **Source**, select:
   - Branch: `main`
   - Folder: `/ (root)`
5. Click **Save**
6. Wait a few minutes
7. Your site will be live at: `https://YOUR_USERNAME.github.io/REPO_NAME/`

### Method 2: Using GitHub Actions (Automated)

A GitHub Actions workflow file has been created for you at:
`.github/workflows/deploy.yml`

This will automatically deploy your app whenever you push changes.

---

## Future Updates

Whenever you make changes to your app:

```powershell
# 1. Stage your changes
git add .

# 2. Commit with a descriptive message
git commit -m "Description of what you changed"

# 3. Push to GitHub
git push
```

---

## Useful Git Commands

```powershell
# Check status of your files
git status

# View commit history
git log --oneline

# Create a new branch for features
git checkout -b feature-name

# Switch back to main branch
git checkout main

# Pull latest changes from GitHub
git pull

# View remote repository URL
git remote -v
```

---

## Troubleshooting

### Issue: "Permission denied"
- Make sure you're using a Personal Access Token, not your password
- Check that the token has `repo` permissions

### Issue: "Repository not found"
- Verify the repository URL is correct
- Check that you have access to the repository

### Issue: "Failed to push"
- Try: `git pull origin main --rebase` then `git push`

### Issue: "Large files"
- GitHub has a 100MB file size limit
- Check your `.gitignore` is excluding large files

---

## Repository Structure

Your GitHub repository will contain:

```
mythos-lab/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Auto-deployment config
├── css/
│   ├── style.css
│   └── inputs.css
├── js/
│   ├── store.js
│   ├── components.js
│   └── app.js
├── index.html
├── manifest.json
├── Dockerfile
├── .gitignore
├── README.md
└── TASKS.md
```

---

## Next Steps

1. ✅ Push code to GitHub (Steps 1-7)
2. ✅ Verify files are uploaded (Step 8)
3. 🌐 (Optional) Enable GitHub Pages for live demo
4. 📝 (Optional) Add badges to README
5. 🎨 (Optional) Add screenshots to repository
6. 📢 (Optional) Share your project!

---

**Created**: 2026-01-09
**Last Updated**: 2026-01-09
