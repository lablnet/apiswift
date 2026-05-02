# APISwift

APISwift is a high-performance, developer-first API testing platform designed for speed, privacy, and productivity. Built with a modern tech stack, it provides a seamless experience for testing, organizing, and managing your API requests—all within a stunning, glassmorphic interface.

![APISwift Banner](apps/web/public/banner.png)

## ✨ Features

### 🛠️ Core Capabilities
- **Universal Request Engine**: Support for all HTTP methods (GET, POST, PUT, DELETE, etc.).
- **Smart Headers**: Toggle between an intuitive **Form Mode** for key-value pairs and a **Raw Mode** for direct string editing.
- **Dynamic Body Types**: Full support for JSON, Form-Data, and Raw text bodies with syntax highlighting.
- **Integrated Auth**: Seamlessly handle **Bearer Token** and **Basic Auth** requirements.
- **OpenAPI Documentation**: Export your projects as standard **OpenAPI 3.0 (Swagger)** specifications with one click.

### 🗄️ Persistence & Storage
- **Local SQLite WASM Engine**: Your data stays *yours*. All projects, history, and requests are stored in a local, browser-based SQLite database for maximum performance and privacy.
- **Project Management**: Organize your workspace with dedicated Projects. Save, group, and manage related requests effortlessly.
- **Persistent History**: Never lose a request. APISwift automatically tracks your execution history with full state recovery.

### 🎨 Premium Experience
- **Vibrant Aesthetics**: A sleek, dark-mode interface built with glassmorphism and a harmonious slate-blue color palette.
- **Glassmorphic UI**: High-end design with subtle blurs, gradients, and micro-animations.
- **Responsive Layout**: Optimized for all screen sizes, providing a consistent experience from desktop to mobile.

## 🏗️ Architecture

APISwift is built as a highly modular Monorepo for maximum scalability:

- **Frontend**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Database Layer**: [SQL.js](https://sql.js.org/) (SQLite WASM)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Workspace**: [pnpm Workspaces](https://pnpm.io/workspaces)

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [pnpm](https://pnpm.io/) (Recommended)

### Installation
```bash
# Clone the repository
git clone https://github.com/your-username/apiswift.git

# Install dependencies
pnpm install

# Start the development server
pnpm dev
```

## 📂 Project Structure
```text
.
├── apps/
│   └── web/            # Main React application
├── packages/
│   ├── ui/             # Reusable component library & feature modules
│   ├── lib/            # Core business logic, DB layer, and API utilities
│   ├── store/          # Global state (Zustand)
│   └── hooks/          # Custom React hooks
├── public/             # Static assets (WASM binaries, logos)
└── package.json        # Workspace configuration
```

## 🔒 Privacy First
APISwift is designed with privacy in mind. Unlike other tools, your request data, headers, and secrets are **never sent to a third-party cloud**. Everything is processed in your browser and stored in your local machine's storage.

---

Built with ❤️ by the <a href='https://lablnet.com'>Muhammad Umer Farooq</a>.
