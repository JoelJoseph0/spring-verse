# 🚀 Quick Start - Three.js Integration

## ⚡ 3-Step Setup

### Step 1: Install Dependencies
```bash
cd springverse-frontend
npm install three @react-three/fiber @react-three/drei
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open Browser
Navigate to `http://localhost:5173` and enjoy the 3D experience! 🎉

---

## 🎨 What You'll See

### On Landing Page (`/`):
- Interactive 3D scene with rotating cube
- 50 orbiting particles
- Animated spheres
- Code rings
- Hover effects
- **Try**: Drag to rotate, scroll to zoom!

### On Login Page (`/login`):
- Floating code symbols
- 3D background animation
- Particle effects

---

## 🔧 Alternative: Pure CSS Version

If you want to test without installing Three.js first:

1. Open `src/pages/public/Landing.jsx`
2. Replace the import:
```jsx
// Change this:
const Scene3D = lazy(() => import('../../components/Scene3D'))

// To this:
const Scene3D = lazy(() => import('../../components/SimpleCube3D'))
```

3. Save and refresh - you'll see the CSS-only 3D cube!

---

## 📋 Checklist

- [ ] Installed three.js packages
- [ ] Started dev server
- [ ] Visited landing page
- [ ] Tried dragging the 3D scene
- [ ] Checked login page background
- [ ] Read customization guide in THREE_JS_SETUP.md

---

## ❓ Having Issues?

### Can't install packages?
Try: `cmd /c "npm install three @react-three/fiber @react-three/drei"`

### White screen?
1. Check browser console for errors
2. Verify all packages installed: `npm list three`
3. Clear cache: `npm cache clean --force`
4. Reinstall: `rm -rf node_modules && npm install`

### Scene not visible?
1. Wait a moment for lazy loading
2. Check that WebGL is enabled in your browser
3. Try the SimpleCube3D fallback (pure CSS)

---

## 🎯 Key Files

| File | Purpose |
|------|---------|
| `Scene3D.jsx` | Main 3D scene (Three.js) |
| `Login3D.jsx` | Login background (Three.js) |
| `SimpleCube3D.jsx` | CSS-only alternative |
| `THREE_JS_SETUP.md` | Full documentation |
| `3D_FEATURES_SUMMARY.md` | Feature overview |

---

## 💡 Quick Customization

### Change Colors:
```jsx
// In Scene3D.jsx, find:
color="#6366f1"  // Change to any hex color
```

### Adjust Speed:
```jsx
// In Scene3D.jsx, find:
meshRef.current.rotation.x += 0.01  // Increase for faster
```

### More/Less Particles:
```jsx
// In Scene3D.jsx, find:
const particlesCount = 50  // Change this number
```

---

**Ready to customize?** Read `THREE_JS_SETUP.md` for detailed instructions!

**Need inspiration?** Check `3D_FEATURES_SUMMARY.md` for cool ideas!

Happy coding! 🚀✨
