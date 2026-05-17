# React Three.js Starter

A modern React Three.js starter template built with React 19, TypeScript, and Vite 8. This template provides a batteries-included setup to get started with 3D web development using React Three Fiber and Drei.

## 🚀 Features

- **React 19** — Latest React with modern features
- **React Three Fiber** — React renderer for Three.js
- **React Three Drei** — Useful helpers and abstractions (OrbitControls, Environment HDRI, etc.)
- **TypeScript 6** — Full type safety
- **Vite 8** — Blazing fast builds powered by Rolldown
- **ESLint** — Code linting with React-specific rules
- **Leva** — Runtime GUI controls for tweaking scene properties
- **r3f-perf** — FPS/memory/draw-call performance overlay (toggleable)
- **@react-three/a11y** — Accessibility for 3D content
- **@react-three/postprocessing** — Post-processing effects (bloom, SSAO, vignette, etc.)

## 📦 Included Dependencies

### Core

- `three` — JavaScript 3D library
- `@react-three/fiber` — React renderer for Three.js
- `@react-three/drei` — Collection of useful helpers for React Three Fiber
- Full TypeScript support with `@types/three`

### Developer Experience

- `leva` — GUI controls panel for real-time parameter tweaking
- `r3f-perf` — Performance monitoring overlay
- `@react-three/a11y` — Screen reader support for 3D scenes
- `@react-three/postprocessing` — Post-processing effects pipeline

## 🛠 Getting Started

1. Clone or use this template
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173`

## 📝 Available Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run preview` — Preview production build
- `npm run lint` — Run ESLint

## 🎯 Project Structure

```
src/
├── App.tsx                     # Canvas configuration + Leva panel + A11y announcer
├── main.tsx                    # Application entry point
├── index.css                   # Global styles
├── vite-env.d.ts               # Vite type definitions
└── components/
    ├── Experience.tsx           # Scene wrapper (Suspense, Environment, OrbitControls, Perf)
    ├── Lighting.tsx             # Ambient + directional lights with Leva controls
    └── Scene.tsx                # 3D objects (box with Leva-controllable material + animation)
```

## 🎮 Leva Controls

Expand the Leva panel (top-right corner) to access:

| Section | Controls |
|---|---|
| **Debug** | `showPerf` (toggle performance overlay), `envPreset` (HDRI environment) |
| **Lighting > ambient** | `ambientIntensity` |
| **Lighting > directional** | `dirIntensity`, `dirPosition`, `showHelper` |
| **Box > material** | `color`, `roughness`, `metalness`, `wireframe` |
| **Box > animation** | `speed` |

## 🌟 Next Steps

This template gives you a solid foundation to build 3D web applications. Consider adding:

- **React Router** — Client-side routing
- **Zustand** — State management
- **React Spring** / **@react-three/rapier** — Animations / Physics simulation
- **GLTF Models** — Load 3D models with `useGLTF` from drei
- **Post-processing effects** — `@react-three/postprocessing` is already installed, add bloom, vignette, etc.

## 🔧 Technical Details

- **Build tool:** Vite 8 with Rolldown (unified Rust-based bundler)
- **React plugin:** [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react) v6 (Oxc-based, no Babel)
- **Node.js:** Requires v20+ (enforced via `.nvmrc` and `engines` field)

## 📚 Resources

- [React Three Fiber Documentation](https://docs.pmnd.rs/react-three-fiber)
- [React Three Drei Documentation](https://docs.pmnd.rs/drei)
- [Three.js Documentation](https://threejs.org/docs/)
- [Leva Documentation](https://github.com/pmndrs/leva)
- [Vite Documentation](https://vite.dev/)

## 🤝 Contributing

Feel free to contribute to this starter template by submitting issues or pull requests.
