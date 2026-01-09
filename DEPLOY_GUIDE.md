# Complete Guide: Deploy MythosLab to GitHub

## 📋 Table of Contents
1. [Install Git](#step-1-install-git)
2. [Create GitHub Account](#step-2-create-github-account)
3. [Initialize Repository](#step-3-initialize-repository)
4. [Push to GitHub](#step-4-push-to-github)
5. [Enable GitHub Pages](#step-5-enable-github-pages)

---

## Step 1: Install Git

### Download Git
1. Go to: **https://git-scm.com/download/win**
2. Download the latest version (64-bit recommended)
3. Run the installer

### Installation Options
- ✅ Use recommended settings (just click "Next")
- ✅ Default editor: Use Visual Studio Code (or your preference)
- ✅ PATH environment: "Git from the command line and also from 3rd-party software"
- ✅ HTTPS transport backend: Use the OpenSSL library
- ✅ Line ending conversions: Checkout Windows-style, commit Unix-style
- ✅ Terminal emulator: Use MinTTY
- ✅ Default pull behavior: Default (fast-forward or merge)

### Verify Installation
After installation, **restart your terminal** and run:
```powershell
git --version
```

You should see something like: `git version 2.43.0.windows.1`

---

## Step 2: Create GitHub Account

If you don't have a GitHub account:

1. Go to: **https://github.com/signup**
2. Enter your email address
3. Create a password
4. Choose a username
5. Verify your account (check email)
6. Complete the setup

---

## Step 3: Initialize Repository

Open **PowerShell** or **Command Prompt** and run these commands:

```powershell
# Navigate to your project
cd "C:\Users\marlina trisia\Downloads\CODES\mythos_lab"

# Initialize Git repository
git init

# Configure your identity (replace with your info)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: MythosLab storytelling platform"
```

---

## Step 4: Push to GitHub

### A. Create Repository on GitHub

1. Go to: **https://github.com/new**
2. Fill in:
   - **Repository name**: `mythos-lab`
   - **Description**: "A storytelling platform for writers and creators"
   - **Visibility**: Public (or Private if you prefer)
   - **⚠️ IMPORTANT**: DO NOT check any boxes (no README, no .gitignore, no license)
3. Click **"Create repository"**

### B. Create Personal Access Token

1. Go to: **https://github.com/settings/tokens**
2. Click **"Generate new token"** → **"Generate new token (classic)"**
3. Settings:
   - **Note**: `MythosLab Deployment`
   - **Expiration**: 90 days (or your preference)
   - **Scopes**: Check ✅ **`repo`** (full control of private repositories)
4. Click **"Generate token"**
5. **⚠️ COPY THE TOKEN NOW** (you won't see it again!)
   - Save it in a safe place (like a password manager)

### C. Connect and Push

**Replace `YOUR_USERNAME` with your actual GitHub username:**

```powershell
# Add remote repository
git remote add origin https://github.com/theimpresionist/mythos-lab.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

When prompted:
- **Username**: Your GitHub username
- **Password**: Paste your Personal Access Token (not your GitHub password!)

---

## Step 5: Enable GitHub Pages

### Option A: Manual Setup (Simple)

1. Go to your repository: `https://github.com/theimpresionist/mythos-lab`
2. Click the **Settings** tab
3. In the left sidebar, click **Pages**
4. Under **Source**:
   - **Branch**: Select `main`
   - **Folder**: Select `/ (root)`
5. Click **Save**
6. Wait 2-3 minutes
7. Your site will be live at: `https://theimpresionist.github.io/mythos-lab/`

### Option B: Automatic (GitHub Actions)

The repository already includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that will automatically deploy your app whenever you push changes.

To enable it:
1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under **Source**, select:
   - **Source**: GitHub Actions
4. The workflow will run automatically on every push

---

## 🎉 You're Done!

Your MythosLab app is now on GitHub!

### What You Can Do Now:

✅ **View your code**: `https://github.com/theimpresionist/mythos-lab`
✅ **Access live app**: `https://theimpresionist.github.io/mythos-lab/` (after Pages is enabled)
✅ **Share with others**: Send them the GitHub Pages link
✅ **Continue development**: Make changes and push updates

---

## 📝 Making Future Updates

Whenever you make changes to your app:

```powershell
# 1. Navigate to project
cd "C:\Users\marlina trisia\Downloads\CODES\mythos_lab"

# 2. Check what changed
git status

# 3. Add changes
git add .

# 4. Commit with message
git commit -m "Description of what you changed"

# 5. Push to GitHub
git push
```

Your GitHub Pages site will automatically update!

---

## 🆘 Troubleshooting

### Issue: "git: command not found"
**Solution**: 
- Install Git (see Step 1)
- Restart your terminal after installation
- Verify with `git --version`

### Issue: "Permission denied" or "Authentication failed"
**Solution**:
- Make sure you're using your Personal Access Token, not your password
- Verify the token has `repo` permissions
- Generate a new token if needed

### Issue: "Repository not found"
**Solution**:
- Check the repository URL is correct
- Verify the repository name matches exactly
- Make sure you have access to the repository

### Issue: "Failed to push some refs"
**Solution**:
```powershell
git pull origin main --rebase
git push origin main
```

### Issue: GitHub Pages shows 404
**Solution**:
- Wait 5-10 minutes after enabling Pages
- Check that `index.html` is in the root directory
- Verify Pages is enabled in Settings
- Check the Actions tab for deployment status

---

## 📚 Additional Resources

- **Git Documentation**: https://git-scm.com/doc
- **GitHub Guides**: https://guides.github.com/
- **GitHub Pages Docs**: https://docs.github.com/en/pages
- **Markdown Guide**: https://www.markdownguide.org/

---

## ✅ Deployment Checklist

- [ ] Git installed and verified
- [ ] GitHub account created
- [ ] Git configured (name and email)
- [ ] Repository initialized locally
- [ ] Files committed
- [ ] GitHub repository created
- [ ] Personal Access Token created and saved
- [ ] Remote repository added
- [ ] Code pushed to GitHub
- [ ] GitHub Pages enabled
- [ ] Live site accessible
- [ ] README updated with correct URLs

---

**Created**: 2026-01-09
**Author**: Bambang Hutagalung
**Project**: MythosLab

---

<div align="center">

**Need quick commands?** See `QUICK_START.md`

**Need detailed workflow?** See `.github/workflows/DEPLOY_TO_GITHUB.md`

</div>
