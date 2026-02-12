# Car Dealer Admin Dashboard

A modern, professional admin dashboard for managing car dealerships, built with React, Vite, and Tailwind CSS.

### UI/UX
- **Responsive design** - works on desktop, tablet, and mobile
- **Toast notifications** for user feedback
- **Loading states** with skeleton screens
- **Confirmation dialogs** for destructive actions
- **Professional styling** with Tailwind CSS and shadcn/ui

## 🛠️ Tech Stack

### Core
- **React 19** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing

### Styling
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Re-usable component library
- **Radix UI** - Headless UI components
- **Lucide React** - Icon library

### State & Data
- **Axios** - HTTP client
- **React Query** - Server state management
- **Custom hooks** - Reusable logic (useDealer, useAuth, useErrorCount)

### Form & Validation
- **Yup** - Schema validation
- **React Toastify** - Toast notifications

## 📦 Installation

### Prerequisites
- Node.js 16+ and npm/yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd car-dealer-rental
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure API endpoint**
   
   Update the API base URL in `src/config/apiConfig.js`:
   ```javascript
   export const API_BASE_URL = "https://your-api-url.com";
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:5173
   ```

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint to check code quality |


## 🔐 Environment Variables

Create a `.env` file in the root directory (optional):

```env
VITE_API_BASE_URL=https://your-api-url.com
```

Then update `apiConfig.js` to use it:
```javascript
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";
```

## 🎨 Customization

### Styling
- Modify `tailwind.config.js` for theme customization
- Update `src/index.css` for global styles
- Components use Tailwind utility classes

### Components
- All UI components are in `src/components/ui/`
- Based on shadcn/ui - fully customizable
- Use `cn()` utility for conditional classes

## 🚀 Deployment

### Build for Production

```bash
npm run build
```
This creates an optimized build in the `dist/` directory.

### Performance Optimizations
- Removed React.StrictMode to prevent duplicate API calls
- Optimized useEffect dependencies to prevent unnecessary re-renders
- Client-side search filtering for instant results

### Code Quality
- ESLint configured for React best practices
- Custom hooks for reusable logic
- Consistent error handling with toast notifications
- TypeScript-ready (can be migrated if needed)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is private and proprietary.

## 👥 Support

For support, contact the development team or open an issue in the repository.

---

**Built with ❤️ using React + Vite**
