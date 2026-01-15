# Placement Tracker App

A full-featured placement tracking system built with React and Vite, connecting to a live backend API.

## 🚀 Live Demo

**Development**: http://localhost:5173  
**Production**: Deploy to get your live URL!

## ✨ Features

### For Students
- 📊 Personal dashboard with profile and academic information
- 🏢 Browse and search companies
- 🔍 Filter companies by industry
- 📝 Apply to companies
- ✅ View placement status

### For Admins
- 📈 Statistics dashboard
- 🏢 Manage companies (Add/Edit/Delete)
- 👥 Manage students
- 📊 Update placement status
- 📋 View placed/unplaced student lists
- 🔍 Search and filter functionality

## 🛠️ Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Routing**: React Router DOM v6
- **HTTP Client**: Axios
- **Icons**: React Icons
- **Styling**: Vanilla CSS with CSS Variables

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/placement-tracker-app.git

# Navigate to project directory
cd placement-tracker-app

# Install dependencies
npm install

# Start development server
npm run dev
```

## 🌐 Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=https://placementstracker-4.onrender.com/api
```

## 🏗️ Build for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

## 🚀 Deployment

### Quick Deploy to Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variable: `VITE_API_BASE_URL`
5. Deploy!

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

## 📱 Usage

### Login Credentials

**Student Account**:
- Email: Any email
- Password: Any password
- Role: Select "Student"

**Admin Account**:
- Email: Any email
- Password: Any password
- Role: Select "Admin"

*Note: Uses mock authentication for demo purposes*

## 📂 Project Structure

```
placement-tracker-app/
├── src/
│   ├── components/       # Reusable UI components
│   ├── contexts/         # React contexts
│   ├── pages/           # Page components
│   ├── services/        # API services
│   ├── utils/           # Utility functions
│   ├── config/          # Configuration files
│   └── styles/          # CSS files
├── public/              # Static assets
└── dist/                # Production build
```

## 🎨 Design Features

- Modern gradient color scheme
- Fully responsive design
- Smooth animations
- Mobile-friendly navigation
- Professional UI/UX

## 🔗 API Integration

Connects to: `https://placementstracker-4.onrender.com/api`

### Endpoints Used
- `/students` - Student management
- `/companies` - Company management
- Authentication endpoints

## 📄 License

MIT License

## 👨‍💻 Author

Built with ❤️ using React and Vite

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📞 Support

For support, email your-email@example.com or open an issue.

---

**Happy Coding! 🎉**
