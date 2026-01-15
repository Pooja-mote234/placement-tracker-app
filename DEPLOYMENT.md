# Deployment Instructions - Quick Start

## Fastest Way to Deploy (Vercel)

### Prerequisites
- GitHub account
- Git installed on your computer

### Steps

1. **Install Git** (if not already installed):
   - Download from: https://git-scm.com/download/win
   - Install with default settings

2. **Create GitHub Repository**:
   - Go to https://github.com/new
   - Repository name: `placement-tracker-app`
   - Make it Public or Private
   - Click "Create repository"

3. **Push Your Code to GitHub**:
   Open PowerShell in your project folder and run:
   ```powershell
   cd C:\Users\mote3\Downloads\Medibook_backend-main\Medibook_backend-main\placement-tracker-app
   
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/placement-tracker-app.git
   git push -u origin main
   ```
   
   Replace `YOUR_USERNAME` with your GitHub username.

4. **Deploy on Vercel**:
   - Go to https://vercel.com/signup
   - Sign up with GitHub
   - Click "New Project"
   - Import your `placement-tracker-app` repository
   - Vercel will auto-detect settings
   - Add environment variable:
     - Name: `VITE_API_BASE_URL`
     - Value: `https://placementstracker-4.onrender.com/api`
   - Click "Deploy"

5. **Done!** 🎉
   - Your app will be live in 2-3 minutes
   - You'll get a URL like: `https://placement-tracker-app.vercel.app`

---

## Alternative: Deploy Without Git (Vercel CLI)

If you don't want to use GitHub:

1. **Install Vercel CLI**:
   ```powershell
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```powershell
   vercel login
   ```

3. **Deploy**:
   ```powershell
   cd C:\Users\mote3\Downloads\Medibook_backend-main\Medibook_backend-main\placement-tracker-app
   vercel
   ```
   
   Follow the prompts:
   - Set up and deploy? Yes
   - Which scope? (select your account)
   - Link to existing project? No
   - Project name? placement-tracker-app
   - Directory? ./
   - Override settings? No

4. **Set Environment Variable**:
   ```powershell
   vercel env add VITE_API_BASE_URL
   ```
   Enter: `https://placementstracker-4.onrender.com/api`
   Select: Production

5. **Deploy to Production**:
   ```powershell
   vercel --prod
   ```

---

## Test Your Deployment

After deployment, test:
1. Open your deployed URL
2. Login as Student
3. Check if companies load
4. Login as Admin
5. Verify all features work

---

## Need Help?

If you encounter issues:
1. Check the deployment guide for detailed troubleshooting
2. Verify environment variables are set
3. Check build logs on Vercel/Netlify dashboard
