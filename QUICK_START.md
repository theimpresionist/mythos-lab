# Quick Start: Push to GitHub

## 🚀 Fast Track (Copy & Paste These Commands)

### Step 1: Initialize Git
```powershell
cd "C:\Users\marlina trisia\Downloads\CODES\mythos_lab"
git init
```

### Step 2: Add Files
```powershell
git add .
```

### Step 3: First Commit
```powershell
git commit -m "Initial commit: MythosLab storytelling platform"
```

### Step 4: Create GitHub Repo
1. Go to https://github.com/new
2. Repository name: `mythos-lab`
3. Click "Create repository"
4. **DO NOT** check any boxes (no README, no .gitignore)

### Step 5: Connect to GitHub
**Replace `YOUR_USERNAME` with your GitHub username!**

```powershell
git remote add origin https://github.com/YOUR_USERNAME/mythos-lab.git
git branch -M main
git push -u origin main
```

### Step 6: Enter Credentials
- **Username**: Your GitHub username
- **Password**: Use a Personal Access Token (see below)

---

## 🔑 Create Personal Access Token

1. Go to: https://github.com/settings/tokens
2. Click "Generate new token (classic)"
3. Name: `MythosLab`
4. Check: ✅ `repo` (full control)
5. Click "Generate token"
6. **COPY THE TOKEN** (you won't see it again!)
7. Use this as your password when pushing

---

## 🌐 Enable GitHub Pages (Optional)

After pushing to GitHub:

1. Go to your repo: `https://github.com/YOUR_USERNAME/mythos-lab`
2. Click **Settings** tab
3. Click **Pages** (left sidebar)
4. Under **Source**:
   - Branch: `main`
   - Folder: `/ (root)`
5. Click **Save**
6. Wait 2-3 minutes
7. Your app will be live at: `https://YOUR_USERNAME.github.io/mythos-lab/`

---

## 📝 Future Updates

Whenever you make changes:

```powershell
git add .
git commit -m "Your change description"
git push
```

---

## ✅ Checklist

- [ ] Git installed (`git --version`)
- [ ] GitHub account created
- [ ] Personal Access Token created
- [ ] Repository created on GitHub
- [ ] Code pushed to GitHub
- [ ] GitHub Pages enabled (optional)
- [ ] Live site working (optional)

---

## 🆘 Troubleshooting

### "git: command not found"
- Install Git from: https://git-scm.com/download/win
- Restart your terminal after installation

### "Permission denied"
- Use Personal Access Token, not your password
- Make sure token has `repo` permissions

### "Repository not found"
- Check the URL is correct
- Verify repository name matches

---

**Need detailed instructions?** See `DEPLOY_TO_GITHUB.md`
