# babylonjs-react-github-starter

A modern starter template combining BabylonJS for 3D rendering with React for the user interface.

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://github.com/codespaces/new?repo=axeljaeger/babylonjs-react-github-starter)

[![Checked with Biome](https://img.shields.io/badge/Checked_with-Biome-60a5fa?style=flat&logo=biome)](https://biomejs.dev)

## Features

- 🎮 **BabylonJS 3D Rendering** - Powerful 3D engine with tree-shakeable imports
- ⚛️ **React 19** - Function components and hooks, without a router or state library
- 🚀 **Vite** - Lightning-fast development and optimized production builds
- 📘 **TypeScript** - Full type safety and IntelliSense support
- 🎨 **Modern UI** - Styled overlay components that interact with the 3D scene
- 🔧 **Biome** - Fast formatting and linting
- 📦 **GitHub Pages Ready** - Automatic deployment workflow included

## What's Included

This starter demonstrates:

- Full-screen 3D canvas with BabylonJS
- Interactive React components overlaying the 3D scene
- Control panel to manipulate the scene
- FPS counter displaying real-time frame rate
- Sphere color changing (red, green, blue)
- Camera reset functionality
- Proper TypeScript typing throughout
- A custom hook that connects BabylonJS with React state

## Getting Started

### Prerequisites

- Node.js 20.19+, 22.12+ or 24+ (24 recommended)
- npm or yarn

### Installation

1. **Use this template** to create a new repository (or clone it):

   ```bash
   git clone https://github.com/axeljaeger/babylonjs-react-github-starter.git
   cd babylonjs-react-github-starter
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Start the development server**:

   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to `http://localhost:5173`

The dev server is only reachable from your own machine. To open the app on another device in a network you trust, run `npm run dev -- --host`.

## Development Commands

- `npm run dev` - Start the development server with hot reload
- `npm run build` - Check the types and build for production
- `npm run build:analyze` - Build and write a [Sonda](https://sonda.dev/) bundle size report to `dist/bundle-report.html`. Every pull request gets the same report from [bundle-report-action](https://github.com/axeljaeger/bundle-report-action), linked in a comment that also shows how the sizes change. It is also in the **Artifacts** tab, once you enable **Pull Request Artifacts** in the feature preview of your GitHub account
- `npm run preview` - Preview the production build locally
- `npm run test:e2e` - Build the app, open it in a real browser and check that the 3D scene appears. Install the browser once with `npx playwright install chromium`. The same test runs for every pull request and before every deployment.
- `npm run lint` - Run Biome linter
- `npm run format` - Check the formatting with Biome
- `npm run format:fix` - Format code with Biome

## Project Structure

```
babylonjs-react-github-starter/
├── .github/
│   └── workflows/
│       ├── biome.yml             # Linting and formatting
│       ├── browser-test.yml      # Checks the 3D scene in a real browser
│       ├── bundle-report.yml     # Bundle size report for pull requests
│       ├── publish-to-pages.yml  # GitHub Pages deployment workflow
│       └── pull-request.yml      # Browser test and automatic dependency updates
├── .devcontainer/
│   └── devcontainer.json       # Dev container configuration
├── .vscode/
│   └── extensions.json         # Recommended VS Code extensions
├── e2e/
│   └── app.spec.ts            # Browser test
├── src/
│   ├── components/
│   │   ├── Sidebar.tsx        # Control panel component
│   │   └── Sidebar.module.css # Styles that only apply to the control panel
│   ├── hooks/
│   │   └── useBabylonScene.ts # BabylonJS engine, scene and render loop
│   ├── App.tsx                # Root component - holds the state and the canvas
│   ├── App.module.css         # Styles of the root component
│   ├── main.tsx               # Entry point - renders the app
│   └── index.css              # Global styles
├── public/
│   └── favicon.svg
├── index.html                  # HTML entry point
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
├── vite.config.ts              # Vite configuration
├── playwright.config.ts        # Browser test configuration
├── biome.json                  # Biome configuration
└── README.md                   # Documentation
```

## How It Works

### BabylonJS Scene

The 3D scene lives in the custom hook `src/hooks/useBabylonScene.ts`. It includes:

- An ArcRotateCamera that circles around the sphere
- HemisphericLight for illumination
- A sphere with a material
- A ground plane

### Integration Pattern

```tsx
const canvasRef = useRef<HTMLCanvasElement>(null);
const [color, setColor] = useState<ColorPreset>('red');
const { fps, resetCamera } = useBabylonScene(canvasRef, { color });
```

React values go into the hook, and what the UI needs comes out. `Sidebar.tsx` knows nothing about BabylonJS and only works with props.

### Why It Is Built This Way

- **A custom hook instead of a canvas component**: Hooks are React's way to [connect to an external system](https://react.dev/learn/reusing-logic-with-custom-hooks). A component would have to expose `resetCamera()` to its parent with `useImperativeHandle`, which React recommends only as a last resort.
- **Refs for BabylonJS objects, state for the UI**: BabylonJS has its own render loop. Changing the camera or a material must not make React render again, so these objects are kept in refs. Only `color` and `fps` are state.
- **Two effects**: One creates the scene, the other applies the color. If both were one effect, every color change would create the engine again.
- **StrictMode**: In development, React mounts every component twice, so you will see BabylonJS start twice in the console. This shows early if the cleanup function forgets something. The published build starts it once.
- **CSS Modules**: Class names from `*.module.css` only apply to the component that imports them. Vite supports this without extra packages.
- **No React Compiler**: It saves unnecessary renders in larger apps. Here it would only add dependencies. See the [installation guide](https://react.dev/learn/react-compiler/installation) if your app grows.

## Deployment to GitHub Pages

The repository includes a GitHub Actions workflow that automatically builds and deploys your project to GitHub Pages on every push to the default branch.

### Setup

1. Go to your repository **Settings** → **Pages**
2. Under "Source", select **GitHub Actions**
3. Push to your default branch, and the workflow will automatically deploy

The workflow file is located at `.github/workflows/publish-to-pages.yml`

## Customization

### Adopting the Template

In your own project:

1. Update the `name` field in `package.json`
2. Update the title in `index.html`
3. Update the repository link in `src/components/Sidebar.tsx`

### Adding More Components

Create new React components in `src/components/`:

```tsx
interface Props {
  name?: string;
}

export default function Greeting({ name = 'World' }: Props) {
  return <div>Hello, {name}!</div>;
}
```

### Modifying the 3D Scene

Edit `src/hooks/useBabylonScene.ts` to add more objects, lights, or change the scene setup. BabylonJS has extensive documentation and examples at [babylonjs.com](https://www.babylonjs.com/).

## Automatic Dependency Upgrades

[Dependabot](https://github.com/dependabot) creates pull requests for outdated dependencies. In your own project, updates are not merged automatically. To let `.github/workflows/pull-request.yml` merge minor and patch updates as soon as all workflows succeed, open **Settings** → **Secrets and variables** → **Actions** → **Variables** and create the variable `DEPENDABOT_AUTO_MERGE` with the value `true`.

## Technologies Used

- [BabylonJS](https://www.babylonjs.com/) - 3D rendering engine
- [React](https://react.dev/) - UI library
- [Vite](https://vite.dev/) - Build tool and dev server
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Biome](https://biomejs.dev/) - Linting and formatting

## Related Work

- [BabylonJS-React-Template](https://github.com/microsoft/BabylonJS-React-Template) - Microsoft's larger template, which also includes Cesium, Microsoft login and Redux. Choose it if you need these, and this starter if you only want React and BabylonJS.
- [babylonjs-svelte-github-starter](https://github.com/axeljaeger/babylonjs-svelte-github-starter) - BabylonJS + Svelte
- [babylonjs-lit-github-starter](https://github.com/axeljaeger/babylonjs-lit-github-starter) - BabylonJS + Lit
- [babylonjs-vite-ts-github-starter](https://github.com/axeljaeger/babylonjs-vite-ts-github-starter) - BabylonJS + Vite + TypeScript
- [babylonjs-angular-github-starter](https://github.com/axeljaeger/babylonjs-angular-github-starter) - BabylonJS + Angular
- [BabylonJS Playground](https://playground.babylonjs.com/) - Online BabylonJS editor

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contributing

Contributions are welcome! Feel free to submit issues or pull requests.
