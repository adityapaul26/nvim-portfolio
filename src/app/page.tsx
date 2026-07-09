"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Folder,
  FolderOpen,
  File,
  FileText,
  Search,
  Settings,
  Clock,
  RotateCcw,
  Power,
  Terminal,
  Zap,
  X,
  ChevronDown,
  ChevronRight,
  Plus,
  HelpCircle,
  Check,
  ExternalLink,
  Eye,
  FilePlus,
  Play,
  User,
  Lightbulb,
  Calendar,
  Mail,
} from "lucide-react";

// --- MOCK FILESYSTEM ---
interface FileNode {
  name: string;
  path: string;
  type: "file" | "directory";
  content?: string;
  children?: FileNode[];
}

const initialFileSystem: FileNode[] = [
  {
    name: "aditya-paul",
    path: "/aditya-paul",
    type: "directory",
    children: [
      {
        name: "about_me.md",
        path: "/aditya-paul/about_me.md",
        type: "file",
        content: `# Aditya Paul - About Me

I am a passionate Software Engineer and Full-Stack Developer who loves crafting terminal-themed user interfaces, system utilities, and highly interactive web applications.

## Background
- 💻 Specialized in full-stack JavaScript/TypeScript, React, Next.js, and Node.js.
- ⚙️ Deeply interested in terminal productivity, Vim/Neovim workflows, and system optimization.
- 🚀 Believer in clean code, robust architectures, and pixel-perfect UI designs.

## Why Neovim?
Because productivity should match the speed of thought. Modal editing, keyboard-driven navigation, and infinite customizability make Neovim the ultimate development environment. This portfolio is a tribute to that workflow!

_Use :help for editor shortcut commands, or navigate using standard Vim motions (h/j/k/l)!_`,
      },
    ],
  },
  {
    name: "skills",
    path: "/skills",
    type: "directory",
    children: [
      {
        name: "languages.md",
        path: "/skills/languages.md",
        type: "file",
        content: `# Programming Languages

Here are the languages I speak to computers:

- **TypeScript / JavaScript** (Expert) - Main language for frontend and backend web applications.
- **Python** (Advanced) - Used for scripting, data analysis, and AI/ML prototypes.
- **C++ / C** (Intermediate) - Used for systems programming and algorithm challenges.
- **Go** (Intermediate) - Building high-performance, concurrent backend microservices.
- **HTML5 & CSS3** (Expert) - Crafting beautiful, responsive layouts from scratch.`,
      },
      {
        name: "frontend.md",
        path: "/skills/frontend.md",
        type: "file",
        content: `# Frontend Tech Stack

I love building smooth, interactive user experiences:

- **Frameworks**: React, Next.js (App Router & Pages Router), Svelte.
- **State Management**: Redux Toolkit, Zustand, React Context.
- **Styling**: Vanilla CSS, Tailwind CSS, Sass, CSS Modules.
- **Animations**: Framer Motion, GSAP, WebGL (Three.js).
- **Bundlers**: Vite, Webpack, Turbopack.`,
      },
      {
        name: "backend.md",
        path: "/skills/backend.md",
        type: "file",
        content: `# Backend & Databases

Robust, scalable server-side systems:

- **Runtimes & Frameworks**: Node.js, Express, Fastify, NestJS, FastAPI.
- **Databases**: PostgreSQL, MySQL, MongoDB, SQLite, Redis.
- **APIs**: RESTful APIs, GraphQL, WebSockets.
- **Testing**: Jest, Cypress, Vitest, Playwright.`,
      },
      {
        name: "tools_and_devops.md",
        path: "/skills/tools_and_devops.md",
        type: "file",
        content: `# Tools & DevOps

My developer toolkit and operational skills:

- **Editor**: Neovim (using a highly customized Lua config!).
- **OS/Shell**: Linux (Arch / Ubuntu), macOS, Bash/Zsh, tmux.
- **DevOps**: Docker, Docker Compose, Git & GitHub Actions (CI/CD).
- **Cloud/Hosting**: AWS, Vercel, Netlify, Render.`,
      },
    ],
  },
  {
    name: "projects",
    path: "/projects",
    type: "directory",
    children: [
      {
        name: "neovim-portfolio.md",
        path: "/projects/neovim-portfolio.md",
        type: "file",
        content: `# Neovim-Themed Portfolio (This Website!)

A full-blown terminal simulation web app replicating a customized LazyVim editor inside the browser.

## Features:
- 🛠️ **Real Vim Keybindings**: Supports \`h/j/k/l\` cursor motions, \`i\` for insert, \`Esc\` for normal, and \`:\` for commands.
- 📂 **Neo-Tree File Explorer**: Expand/collapse folders, navigate with keys, and select files to edit.
- 🔍 **Telescope Fuzzy Finder**: Fast search over all files (\`f\` or \`:Telescope\`) or text content (\`g\`).
- ⚡ **Lazy Plugin Manager**: Interactive plugin list (\`l\` or \`:Lazy\`) simulating loading states and active configurations.
- 📝 **Hybrid Line Numbers**: Authentic relative and absolute line numbers depending on cursor row.
- 📟 **ToggleTerm Terminal**: Open a real interactive shell simulation inside the editor using \`Ctrl+t\` or click the terminal tab!

## Tech Stack:
- Next.js (React), TypeScript, Custom CSS Modules, Lucide Icons`,
      },
      {
        name: "collaborative-compiler.md",
        path: "/projects/collaborative-compiler.md",
        type: "file",
        content: `# Collaborative Code Compiler

A real-time, multi-user coding environment with active code compilation and shared terminals.

## Key Features:
- 🧑‍💻 **Real-time Collaboration**: Multi-cursor editor using Yjs and WebRTC/WebSockets.
- ⚡ **Online Execution**: Sandbox container environment that compiles and executes Python, JS, C++, Go, and Rust.
- 🛡️ **Secure Execution**: Code runs in isolated Docker containers with memory and CPU limit quotas.
- 💬 **Live Chat & Voice**: Built-in messaging and WebRTC audio channels for paired programming sessions.`,
      },
      {
        name: "git-node-visualizer.md",
        path: "/projects/git-node-visualizer.md",
        type: "file",
        content: `# Git Node Graph Visualizer

An interactive educational tool that visualizes Git operations (commit, branch, checkout, merge, rebase) in real-time.

## Key Features:
- 📊 **Dynamic Node Graph**: Renders repository state as an interactive SVG node graph.
- 🛠️ **Git Command Emulator**: Interactive terminal where users run standard Git commands, showing immediate visual impact on the graph.
- 🎓 **Guided Tutorials**: Interactive modules covering basic to advanced Git workflows (e.g., resolving conflicts, cherry-picking, interactive rebasing).`,
      },
    ],
  },
  {
    name: "experience",
    path: "/experience",
    type: "directory",
    children: [
      {
        name: "resume.md",
        path: "/experience/resume.md",
        type: "file",
        content: `# Experience & Resume

## Software Engineer - Core Platform
**TechCorp Solutions** | *Jan 2024 – Present*
- Architected migration of legacy React dashboards to **Next.js App Router**, cutting initial page load times by 40%.
- Implemented global state management and caching strategies using **Zustand** and **React Query**, reducing API overhead by 30%.
- Established testing standards with **Jest** and **Cypress**, achieving 85%+ code coverage.

## Full-Stack Web Developer
**StartupX Technologies** | *Jun 2022 – Dec 2023*
- Designed and built real-time tracking systems using **Fastify**, **TypeScript**, and **WebSockets**.
- Optimized database queries and index layouts in **PostgreSQL**, improving dashboard loading times by 50%.
- Managed deployment pipelines using **GitHub Actions**, **Docker**, and **AWS ECS**.`,
      },
    ],
  },
  {
    name: "contact",
    path: "/contact",
    type: "directory",
    children: [
      {
        name: "socials.md",
        path: "/contact/socials.md",
        type: "file",
        content: `# Contact Details & Social Links

Let's connect! You can reach out to me through any of the channels below:

- 📧 **Email**: [aditya.paul@example.com](mailto:aditya.paul@example.com)
- 🐙 **GitHub**: [github.com/adityapaul](https://github.com/adityapaul)
- 💼 **LinkedIn**: [linkedin.com/in/adityapaul](https://linkedin.com/in/adityapaul)
- 🐦 **Twitter**: [twitter.com/adityapaul](https://twitter.com/adityapaul)

---

*Tip: In Normal mode, type \`:q\` to go back to the home screen!*`,
      },
    ],
  },
  {
    name: "help.txt",
    path: "/help.txt",
    type: "file",
    content: `# Neovim Simulator Help & Keybindings

Welcome to the Neovim Portfolio Help! You can control this entire website using your keyboard, just like in a real terminal.

## Key Modes
- **NORMAL mode** (Default): Navigate, browse files, run commands.
- **INSERT mode**: Edit text file buffers.
- **COMMAND mode**: Run editor commands by pressing \`:\`.

## Navigating the Editor (Normal Mode)
- \`h\`, \`j\`, \`k\`, \`l\` : Move cursor Left, Down, Up, Right.
- \`i\`           : Switch to INSERT mode.
- \`Esc\`         : Go back to NORMAL mode.
- \`u\`           : Undo last text change (when in Normal mode).

## Telescope Fuzzy Finder
- \`f\` or \`Ctrl+p\`  : Open Telescope (Find Files).
- \`g\`            : Open Telescope (Live Grep / Find Text).
- \`j\` / \`k\` (in list) : Select files/results.
- \`Enter\`        : Open the selected file.
- \`Esc\`          : Close Telescope.

## File Tree (Neo-Tree)
- \`<Leader> e\` (press Space then e) : Toggle File Tree sidebar.
- Use mouse clicks to expand folders or open files directly!

## Command Line (\`:\`)
Press \`:\` to enter command mode, then type one of these:
- \`:w\`          : "Save" current file buffer.
- \`:q\`          : Close active buffer (quits to dashboard if last buffer).
- \`:qa\`         : Close all files and return to dashboard.
- \`:Lazy\`       : Open plugin manager.
- \`:help\`       : Open this help file.`,
  },
];

// --- MOCK PLUGINS ---
interface PluginInfo {
  name: string;
  desc: string;
  time: number;
  status: "loaded" | "idle";
  version: string;
}

const initialPlugins: PluginInfo[] = [
  {
    name: "lazy.nvim",
    desc: "Plugin manager",
    time: 0.8,
    status: "loaded",
    version: "v10.15.2",
  },
  {
    name: "telescope.nvim",
    desc: "Fuzzy finder finder",
    time: 2.1,
    status: "loaded",
    version: "v0.1.5",
  },
  {
    name: "neo-tree.nvim",
    desc: "File explorer sidebar",
    time: 1.8,
    status: "loaded",
    version: "v3.15",
  },
  {
    name: "lualine.nvim",
    desc: "Sleek statusline",
    time: 0.9,
    status: "loaded",
    version: "v0.8.2",
  },
  {
    name: "bufferline.nvim",
    desc: "Tabs and buffers manager",
    time: 1.1,
    status: "loaded",
    version: "v4.5.0",
  },
  {
    name: "nvim-treesitter",
    desc: "Syntax highlighting and parser",
    time: 3.4,
    status: "loaded",
    version: "v0.9.1",
  },
  {
    name: "tokyonight.nvim",
    desc: "Visual theme",
    time: 0.5,
    status: "loaded",
    version: "v2.4",
  },
  {
    name: "gitsigns.nvim",
    desc: "Git decorations in signcolumn",
    time: 0.7,
    status: "loaded",
    version: "v0.7.0",
  },
  {
    name: "toggleterm.nvim",
    desc: "Terminal toggle overlay",
    time: 0.6,
    status: "loaded",
    version: "v2.9.0",
  },
  {
    name: "nvim-cmp",
    desc: "Autocompletion engine",
    time: 1.2,
    status: "loaded",
    version: "v0.0.1",
  },
  {
    name: "mason.nvim",
    desc: "LSP/DAP/Linter package installer",
    time: 1.6,
    status: "loaded",
    version: "v1.8",
  },
  {
    name: "mini.animate",
    desc: "Animations utility",
    time: 1.4,
    status: "loaded",
    version: "v0.11",
  },
];

export default function Home() {
  // --- STATE ---
  const [view, setView] = useState<"dashboard" | "editor" | "lazy" | "goodbye">(
    "dashboard",
  );
  const [fileSystemState, setFileSystemState] =
    useState<FileNode[]>(initialFileSystem);

  // Dashboard selections
  const [selectedMenuIndex, setSelectedMenuIndex] = useState(0);

  // Editor states
  const [openBuffers, setOpenBuffers] = useState<string[]>([]);
  const [activeBufferPath, setActiveBufferPath] = useState<string | null>(null);
  const [vimMode, setVimMode] = useState<"NORMAL" | "INSERT" | "COMMAND">(
    "NORMAL",
  );
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(
    new Set([
      "/aditya-paul",
      "/skills",
      "/projects",
      "/experience",
      "/contact",
    ]),
  );
  const [bufferContents, setBufferContents] = useState<Record<string, string>>(
    {},
  );
  const [undoHistory, setUndoHistory] = useState<Record<string, string[]>>({});

  // Cursor
  const [cursorLine, setCursorLine] = useState(0); // 0-indexed line
  const [cursorCol, setCursorCol] = useState(0); // 0-indexed character

  // Telescope
  const [telescopeOpen, setTelescopeOpen] = useState(false);
  const [telescopeType, setTelescopeType] = useState<"files" | "grep">("files");
  const [telescopeQuery, setTelescopeQuery] = useState("");
  const [telescopeIndex, setTelescopeIndex] = useState(0);

  // Command mode
  const [cmdInput, setCmdInput] = useState("");
  const [toasts, setToasts] = useState<
    Array<{
      id: string;
      message: string;
      type: "info" | "success" | "warn" | "error";
    }>
  >([]);

  // Terminal Buffer
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [terminalHistory, setTerminalHistory] = useState<string[]>([
    "Welcome to ToggleTerm simulation! Type 'help' for options.",
    "Try running 'neofetch' to see system statistics.",
    "",
  ]);
  const [terminalInput, setTerminalInput] = useState("");

  // Refs for tracking textareas
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const terminalInputRef = useRef<HTMLInputElement>(null);
  const telescopeInputRef = useRef<HTMLInputElement>(null);
  const cmdInputRef = useRef<HTMLInputElement>(null);

  // Load buffer contents initially
  useEffect(() => {
    const contents: Record<string, string> = {};
    const loadFiles = (nodes: FileNode[]) => {
      nodes.forEach((node) => {
        if (node.type === "file" && node.content !== undefined) {
          contents[node.path] = node.content;
        } else if (node.children) {
          loadFiles(node.children);
        }
      });
    };
    loadFiles(fileSystemState);
    setBufferContents(contents);
  }, [fileSystemState]);

  // Toast Utility
  const showToast = (
    message: string,
    type: "info" | "success" | "warn" | "error" = "info",
  ) => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  // --- HELPER FUNCTIONS ---
  const getAllFiles = (nodes: FileNode[]): FileNode[] => {
    let files: FileNode[] = [];
    nodes.forEach((node) => {
      if (node.type === "file") {
        files.push(node);
      } else if (node.children) {
        files = [...files, ...getAllFiles(node.children)];
      }
    });
    return files;
  };

  const getFileByPath = (path: string, nodes: FileNode[]): FileNode | null => {
    for (const node of nodes) {
      if (node.path === path) return node;
      if (node.children) {
        const found = getFileByPath(path, node.children);
        if (found) return found;
      }
    }
    return null;
  };

  // --- ACTIONS ---
  const handleOpenFile = (path: string) => {
    if (!openBuffers.includes(path)) {
      setOpenBuffers((prev) => [...prev, path]);
    }
    setActiveBufferPath(path);
    setView("editor");
    setTelescopeOpen(false);
    setVimMode("NORMAL");
    setCursorLine(0);
    setCursorCol(0);
    showToast(`Opened buffer: ${path.split("/").pop()}`, "info");
  };

  const handleCloseBuffer = (path: string) => {
    const nextBuffers = openBuffers.filter((b) => b !== path);
    setOpenBuffers(nextBuffers);
    if (activeBufferPath === path) {
      if (nextBuffers.length > 0) {
        setActiveBufferPath(nextBuffers[nextBuffers.length - 1]);
      } else {
        setActiveBufferPath(null);
        setView("dashboard");
      }
    }
  };

  const saveCurrentBuffer = () => {
    if (activeBufferPath) {
      showToast(`[Written] ${activeBufferPath}`, "success");
    }
  };

  const handleCommandExecute = (cmd: string) => {
    const trimmed = cmd.trim();
    setVimMode("NORMAL");
    setCmdInput("");

    if (trimmed === ":q") {
      if (activeBufferPath) {
        handleCloseBuffer(activeBufferPath);
      } else {
        setView("dashboard");
      }
    } else if (trimmed === ":q!" || trimmed === ":qa") {
      setOpenBuffers([]);
      setActiveBufferPath(null);
      setView("dashboard");
      showToast("Closed all buffers", "info");
    } else if (trimmed === ":w") {
      saveCurrentBuffer();
    } else if (trimmed === ":Lazy") {
      setView("lazy");
    } else if (trimmed === ":help") {
      handleOpenFile("/help.txt");
    } else if (trimmed.startsWith(":Telescope")) {
      const parts = trimmed.split(" ");
      setTelescopeOpen(true);
      setTelescopeType(parts[1] === "live_grep" ? "grep" : "files");
      setTelescopeQuery("");
      setTelescopeIndex(0);
    } else if (trimmed === ":Terminal") {
      setTerminalOpen(true);
    } else {
      showToast(`Unknown command: ${trimmed}`, "error");
    }
  };

  // Dashboard options
  const dashboardMenu = [
    {
      label: "Aditya Paul",
      key: "a",
      icon: <User size={16} />,
      action: () => {
        handleOpenFile("/aditya-paul/about_me.md");
      },
    },
    {
      label: "Projects",
      key: "p",
      icon: <Folder size={16} />,
      action: () => {
        handleOpenFile("/projects/neovim-portfolio.md");
      },
    },
    {
      label: "Skills",
      key: "s",
      icon: <Lightbulb size={16} />,
      action: () => {
        handleOpenFile("/skills/languages.md");
      },
    },
    {
      label: "Exp",
      key: "e",
      icon: <Calendar size={16} />,
      action: () => {
        handleOpenFile("/experience/resume.md");
      },
    },
    {
      label: "Contact",
      key: "c",
      icon: <Mail size={16} />,
      action: () => {
        handleOpenFile("/contact/socials.md");
      },
    },
  ];

  // --- KEYBOARD LISTENERS ---
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // 1. GLOBAL OVERLAYS (Telescope / Command Input / Terminal Input)
      if (telescopeOpen) {
        if (e.key === "Escape") {
          e.preventDefault();
          setTelescopeOpen(false);
        } else if (e.key === "ArrowDown" || (e.ctrlKey && e.key === "j")) {
          e.preventDefault();
          const filtered = getFilteredFiles();
          setTelescopeIndex(
            (prev) => (prev + 1) % Math.max(1, filtered.length),
          );
        } else if (e.key === "ArrowUp" || (e.ctrlKey && e.key === "k")) {
          e.preventDefault();
          const filtered = getFilteredFiles();
          setTelescopeIndex(
            (prev) =>
              (prev - 1 + filtered.length) % Math.max(1, filtered.length),
          );
        } else if (e.key === "Enter") {
          e.preventDefault();
          const filtered = getFilteredFiles();
          if (filtered[telescopeIndex]) {
            handleOpenFile(filtered[telescopeIndex].path);
          }
        }
        return;
      }

      if (vimMode === "COMMAND") {
        if (e.key === "Escape") {
          e.preventDefault();
          setVimMode("NORMAL");
          setCmdInput("");
        } else if (e.key === "Enter") {
          e.preventDefault();
          handleCommandExecute(cmdInput);
        }
        return;
      }

      if (terminalOpen) {
        if (e.ctrlKey && e.key === "t") {
          e.preventDefault();
          setTerminalOpen(false);
        }
        return;
      }

      // 2. DASHBOARD VIEW CONTROLS
      if (view === "dashboard") {
        if (e.key === "j") {
          setSelectedMenuIndex((prev) => (prev + 1) % dashboardMenu.length);
        } else if (e.key === "k") {
          setSelectedMenuIndex(
            (prev) => (prev - 1 + dashboardMenu.length) % dashboardMenu.length,
          );
        } else if (e.key === "Enter") {
          dashboardMenu[selectedMenuIndex].action();
        } else {
          // Direct Hotkeys
          const match = dashboardMenu.find(
            (item) => item.key === e.key.toLowerCase(),
          );
          if (match) {
            match.action();
          }
        }
        return;
      }

      // 3. LAZY PLUGIN MANAGER CONTROLS
      if (view === "lazy") {
        if (e.key === "Escape" || e.key === "q") {
          setView("dashboard");
        }
        return;
      }

      // 4. EDITOR VIEW CONTROLS (NORMAL MODE)
      if (view === "editor" && vimMode === "NORMAL") {
        // Mode Switches
        if (e.key === "i") {
          e.preventDefault();
          setVimMode("INSERT");
          setTimeout(() => textareaRef.current?.focus(), 20);
          return;
        }

        if (e.key === ":") {
          e.preventDefault();
          setVimMode("COMMAND");
          setCmdInput(":");
          setTimeout(() => cmdInputRef.current?.focus(), 20);
          return;
        }

        // Telescope Shortcuts
        if (e.ctrlKey && e.key === "p") {
          e.preventDefault();
          setTelescopeType("files");
          setTelescopeQuery("");
          setTelescopeIndex(0);
          setTelescopeOpen(true);
          return;
        }

        if (e.key === "f") {
          e.preventDefault();
          setTelescopeType("files");
          setTelescopeQuery("");
          setTelescopeIndex(0);
          setTelescopeOpen(true);
          return;
        }

        if (e.key === "g") {
          e.preventDefault();
          setTelescopeType("grep");
          setTelescopeQuery("");
          setTelescopeIndex(0);
          setTelescopeOpen(true);
          return;
        }

        if (e.ctrlKey && e.key === "t") {
          e.preventDefault();
          setTerminalOpen((prev) => !prev);
          return;
        }

        // Sidebar Neo-Tree Toggle via Leader E
        if (e.key === " ") {
          // Wait for next key press for leader
          const handleLeader = (nextEvent: KeyboardEvent) => {
            if (nextEvent.key === "e") {
              setSidebarOpen((prev) => !prev);
            }
            window.removeEventListener("keydown", handleLeader);
          };
          window.addEventListener("keydown", handleLeader);
          return;
        }

        // Navigate Cursor in Normal Mode
        const lines = activeBufferPath
          ? (bufferContents[activeBufferPath] || "").split("\n")
          : [];
        if (lines.length > 0) {
          if (e.key === "k" || e.key === "ArrowUp") {
            e.preventDefault();
            setCursorLine((prev) => Math.max(0, prev - 1));
          } else if (e.key === "j" || e.key === "ArrowDown") {
            e.preventDefault();
            setCursorLine((prev) => Math.min(lines.length - 1, prev + 1));
          } else if (e.key === "h" || e.key === "ArrowLeft") {
            e.preventDefault();
            setCursorCol((prev) => Math.max(0, prev - 1));
          } else if (e.key === "l" || e.key === "ArrowRight") {
            e.preventDefault();
            const maxCol = lines[cursorLine]?.length || 0;
            setCursorCol((prev) => Math.min(maxCol, prev + 1));
          } else if (e.key === "u") {
            // Undo
            e.preventDefault();
            if (activeBufferPath && undoHistory[activeBufferPath]?.length > 0) {
              const hist = undoHistory[activeBufferPath];
              const prevContent = hist[hist.length - 1];
              setBufferContents((prev) => ({
                ...prev,
                [activeBufferPath]: prevContent,
              }));
              setUndoHistory((prev) => ({
                ...prev,
                [activeBufferPath]: hist.slice(0, -1),
              }));
              showToast("Undo change", "info");
            }
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    view,
    vimMode,
    selectedMenuIndex,
    telescopeOpen,
    activeBufferPath,
    bufferContents,
    cursorLine,
    cursorCol,
    telescopeIndex,
    cmdInput,
    terminalOpen,
    undoHistory,
  ]);

  // Adjust cursor column limit on line change
  useEffect(() => {
    if (activeBufferPath) {
      const lines = (bufferContents[activeBufferPath] || "").split("\n");
      const currentLineLength = lines[cursorLine]?.length || 0;
      if (cursorCol > currentLineLength) {
        setCursorCol(Math.max(0, currentLineLength));
      }
    }
  }, [cursorLine, activeBufferPath, bufferContents, cursorCol]);

  // Auto-focus inputs on state changes
  useEffect(() => {
    if (telescopeOpen) {
      telescopeInputRef.current?.focus();
    }
  }, [telescopeOpen]);

  useEffect(() => {
    if (terminalOpen) {
      terminalInputRef.current?.focus();
    }
  }, [terminalOpen]);

  // --- TEXTAREA TYPING (INSERT MODE) ---
  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (!activeBufferPath) return;
    const newContent = e.target.value;
    const oldContent = bufferContents[activeBufferPath] || "";

    // Save history for undo (max 20 states)
    const prevHistory = undoHistory[activeBufferPath] || [];
    if (
      prevHistory.length === 0 ||
      prevHistory[prevHistory.length - 1] !== oldContent
    ) {
      setUndoHistory((prev) => ({
        ...prev,
        [activeBufferPath]: [...prevHistory.slice(-19), oldContent],
      }));
    }

    setBufferContents((prev) => ({
      ...prev,
      [activeBufferPath]: newContent,
    }));

    // Update cursor position from textarea
    const selStart = e.target.selectionStart;
    const linesUpToCursor = newContent.substring(0, selStart).split("\n");
    setCursorLine(linesUpToCursor.length - 1);
    setCursorCol(linesUpToCursor[linesUpToCursor.length - 1].length);
  };

  const handleTextareaSelect = (
    e: React.SyntheticEvent<HTMLTextAreaElement>,
  ) => {
    const target = e.target as HTMLTextAreaElement;
    const selStart = target.selectionStart;
    const content = target.value;
    const linesUpToCursor = content.substring(0, selStart).split("\n");
    setCursorLine(linesUpToCursor.length - 1);
    setCursorCol(linesUpToCursor[linesUpToCursor.length - 1].length);
  };

  // --- TELESCOPE SEARCH MATCHING ---
  const getFilteredFiles = () => {
    const files = getAllFiles(fileSystemState);
    if (!telescopeQuery) return files;

    if (telescopeType === "files") {
      return files.filter((f) =>
        f.name.toLowerCase().includes(telescopeQuery.toLowerCase()),
      );
    } else {
      // Grep text in files
      return files.filter(
        (f) =>
          f.name.toLowerCase().includes(telescopeQuery.toLowerCase()) ||
          (bufferContents[f.path] || "")
            .toLowerCase()
            .includes(telescopeQuery.toLowerCase()),
      );
    }
  };

  // --- TERMINAL EXECUTION (TOGGLETERM) ---
  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = terminalInput.trim();
    if (!trimmed) return;

    let response = "";
    if (trimmed === "clear") {
      setTerminalHistory([]);
      setTerminalInput("");
      return;
    } else if (trimmed === "help") {
      response =
        "Available commands: clear, help, ls, cat [file], neofetch, exit";
    } else if (trimmed === "ls") {
      response = fileSystemState.map((n) => n.name).join("    ");
    } else if (trimmed.startsWith("cat ")) {
      const fileName = trimmed.split(" ")[1];
      const allFiles = getAllFiles(fileSystemState);
      const file = allFiles.find((f) => f.name === fileName);
      response = file
        ? bufferContents[file.path] || ""
        : `cat: ${fileName}: No such file`;
    } else if (trimmed === "exit") {
      setTerminalOpen(false);
      setTerminalInput("");
      return;
    } else if (trimmed === "neofetch") {
      response = `               .,-:;//===\`      aditya@portfolio-neovim
          -,.://===\`\`\`\`\`\`\`\`      -----------------------
        ,;=/\`\`\`\`                  OS: Next.js GNU/Linux x86_64
      i//\`                        Host: Browser Sandbox (Vite/Next)
     i//                          Kernel: 16.2.10-react-canary
    i//                           Uptime: 49 plugins loaded
   i//     i\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\   Shell: bash (custom react shell)
   i//     i\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\   Resolution: 1920x1080
   i//     i\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\   DE: NeoVim IDE (Tokyo Night Palette)
   \`i\\\\                         WM: LazyVim
    \`i\\\\                        Terminal: ToggleTerm.nvim
     \`i\\\\\\\\                       CPU: Intel i7-12700K (8) @ 4.90GHz
       \`=;\\\\\\\\\\\\\\\\\\               Memory: 32GB RAM / 100% Nerd Status`;
    } else {
      response = `bash: ${trimmed}: command not found`;
    }

    setTerminalHistory((prev) => [
      ...prev,
      `$ ${trimmed}`,
      ...response.split("\n"),
      "",
    ]);
    setTerminalInput("");
  };

  // --- FILE TREE SIDEBAR RENDERER ---
  const renderSidebarNode = (node: FileNode, depth = 0) => {
    const isExpanded = expandedFolders.has(node.path);
    const isSelected = activeBufferPath === node.path;
    const paddingLeft = `${depth * 14 + 10}px`;

    if (node.type === "directory") {
      return (
        <div key={node.path}>
          <button
            onClick={() => {
              const next = new Set(expandedFolders);
              if (next.has(node.path)) next.delete(node.path);
              else next.add(node.path);
              setExpandedFolders(next);
            }}
            className="sidebar-row directory-row"
            style={{ paddingLeft }}
          >
            <span className="sidebar-chevron">
              {isExpanded ? (
                <ChevronDown size={14} />
              ) : (
                <ChevronRight size={14} />
              )}
            </span>
            <span className="sidebar-icon dir-icon">
              {isExpanded ? <FolderOpen size={14} /> : <Folder size={14} />}
            </span>
            <span className="sidebar-label font-bold text-white">
              {node.name}
            </span>
          </button>
          {isExpanded &&
            node.children?.map((child) => renderSidebarNode(child, depth + 1))}
        </div>
      );
    }

    return (
      <button
        key={node.path}
        onClick={() => handleOpenFile(node.path)}
        className={`sidebar-row file-row ${isSelected ? "active" : ""}`}
        style={{ paddingLeft }}
      >
        <span className="sidebar-chevron-placeholder" />
        <span
          className={`sidebar-icon file-icon ${isSelected ? "text-cyan" : "text-gray"}`}
        >
          <FileText size={14} />
        </span>
        <span className={`sidebar-label ${isSelected ? "active-text" : ""}`}>
          {node.name}
        </span>
      </button>
    );
  };

  // --- CUSTOM MARKDOWN TREESITTER RENDERER ---
  const renderTreesitterCode = (code: string) => {
    if (!code) return <div className="editor-empty-line">&nbsp;</div>;
    const lines = code.split("\n");

    return lines.map((line, idx) => {
      // Syntax highlight markdown elements
      let lineClass = "";
      let renderedContent: React.ReactNode = line;

      if (line.startsWith("# ")) {
        lineClass = "ts-h1";
        renderedContent = (
          <span className="text-blue font-bold text-lg">{line}</span>
        );
      } else if (line.startsWith("## ")) {
        lineClass = "ts-h2";
        renderedContent = (
          <span className="text-purple font-bold text-md">{line}</span>
        );
      } else if (line.startsWith("### ")) {
        lineClass = "ts-h3";
        renderedContent = <span className="text-cyan font-bold">{line}</span>;
      } else if (line.startsWith("- ") || line.startsWith("* ")) {
        renderedContent = (
          <span>
            <span className="text-orange font-bold">
              {line.substring(0, 2)}
            </span>
            <span className="text-fg-main">{line.substring(2)}</span>
          </span>
        );
      } else if (line.startsWith("    - ") || line.startsWith("    * ")) {
        renderedContent = (
          <span>
            <span className="text-fg-dark"> </span>
            <span className="text-orange font-bold">
              {line.substring(4, 6)}
            </span>
            <span className="text-fg-main">{line.substring(6)}</span>
          </span>
        );
      } else if (line.includes("**")) {
        // Simple bold parser
        const parts = line.split("**");
        renderedContent = parts.map((part, i) =>
          i % 2 === 1 ? (
            <strong key={i} className="text-yellow">
              {part}
            </strong>
          ) : (
            <span key={i}>{part}</span>
          ),
        );
      } else if (line.includes("`")) {
        // Simple inline code parser
        const parts = line.split("`");
        renderedContent = parts.map((part, i) =>
          i % 2 === 1 ? (
            <code
              key={i}
              className="text-orange bg-opacity-10 bg-orange px-1 rounded font-semibold"
            >
              {part}
            </code>
          ) : (
            <span key={i}>{part}</span>
          ),
        );
      } else if (line.startsWith("> ")) {
        renderedContent = <span className="text-green italic">{line}</span>;
      }

      const isCurrentLine = idx === cursorLine;

      return (
        <div
          key={idx}
          className={`editor-line-row ${isCurrentLine ? "bg-selection bg-opacity-20" : ""}`}
        >
          {/* Relative/Absolute line number */}
          <div className="line-number-gutter">
            {isCurrentLine ? (
              <span className="line-num-active">{idx + 1}</span>
            ) : (
              <span className="line-num-relative">
                {Math.abs(idx - cursorLine)}
              </span>
            )}
          </div>
          {/* Text content with artificial blinking block cursor in Normal mode */}
          <div className="line-code-content">
            {isCurrentLine && vimMode === "NORMAL" ? (
              <span>
                {line.substring(0, cursorCol)}
                <span className="vim-block-cursor">
                  {line.charAt(cursorCol) || " "}
                </span>
                {line.substring(cursorCol + 1)}
              </span>
            ) : (
              renderedContent || <span className="opacity-0"> </span>
            )}
          </div>
        </div>
      );
    });
  };

  return (
    <div className="app-container">
      {/* --- TOAST NOTIFICATIONS --- */}
      <div className="toast-container">
        {toasts.map((t) => (
          <div key={t.id} className={`toast-card toast-${t.type}`}>
            <span className="toast-bullet">•</span>
            {t.message}
          </div>
        ))}
      </div>

      {/* ========================================================================= */}
      {/* 1. LAZYVIM DASHBOARD VIEW */}
      {/* ========================================================================= */}
      {view === "dashboard" && (
        <div className="dashboard-container">
          <div className="logo-wrapper">
            <div className="ascii-logo">
              {` 
 █████╗ ██████╗ ██╗████████╗██╗    ██╗ █████╗      ██████╗  █████╗ ██╗   ██╗██╗     
██╔══██╗██╔══██╗██║╚══██╔══╝╚██╗  ██╔╝██╔══██╗     ██╔══██╗██╔══██╗██║   ██║██║     
███████║██║  ██║██║   ██║     ╚████╔╝ ███████║     ██████╔╝███████║██║   ██║██║     
██╔══██║██║  ██║██║   ██║      ╚██╔╝  ██╔══██║     ██╔═══╝ ██╔══██║██║   ██║██║     
██║  ██║██████╔╝██║   ██║       ██║   ██║  ██║     ██║     ██║  ██║╚██████╔╝███████╗
╚═╝  ╚═╝╚═════╝ ╚═╝   ╚═╝       ╚═╝   ╚═╝  ╚═╝     ╚═╝     ╚═╝  ╚═╝ ╚═════╝ ╚══════╝`}
            </div>
            {/* Sleeping animation Z's */}
            <span className="float-z z-1">z</span>
            <span className="float-z z-2">z</span>
            <span className="float-z z-3">Z</span>
            <span className="float-z z-4">z</span>
          </div>

          <div className="menu-list">
            {dashboardMenu.map((item, idx) => {
              const isSelected = idx === selectedMenuIndex;
              const labelWords = item.label.split(" ");
              // Highlight the first word's first letter for visual accuracy
              const firstWord = labelWords[0];
              const restWords = labelWords.slice(1).join(" ");

              return (
                <button
                  key={item.key}
                  onClick={item.action}
                  className={`menu-item ${isSelected ? "selected" : ""}`}
                >
                  <div className="menu-item-left">
                    <span className="menu-icon">{item.icon}</span>
                    <span>
                      {isSelected ? (
                        <>
                          <span className="selected-menu-cursor font-bold bg-white text-black px-0.5 mr-0.5">
                            {firstWord.charAt(0)}
                          </span>
                          <span>
                            {firstWord.substring(1)} {restWords}
                          </span>
                        </>
                      ) : (
                        <span>{item.label}</span>
                      )}
                    </span>
                  </div>
                  <span className="menu-shortcut">{item.key}</span>
                </button>
              );
            })}
          </div>

          <div className="footer-stats">
            <span className="stat-icon">⚡</span>
            <span>
              Neovim loaded <span className="stat-highlight">49</span> plugins
              in <span className="stat-time">12.5ms</span>
            </span>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. LAZY PLUGIN MANAGER VIEW */}
      {/* ========================================================================= */}
      {view === "lazy" && (
        <div className="lazy-manager-overlay">
          <div className="lazy-window">
            <div className="lazy-header">
              <div className="flex items-center gap-2">
                <Zap size={18} className="text-yellow" />
                <span className="font-bold text-white">lazy.nvim</span>
                <span className="text-fg-dark">Plugins management</span>
              </div>
              <button
                onClick={() => setView("dashboard")}
                className="close-btn"
              >
                <X size={16} />
              </button>
            </div>

            <div className="lazy-stats-bar">
              <span className="stat-box">
                <span className="text-green font-bold">12</span> Loaded
              </span>
              <span className="stat-box">
                <span className="text-yellow font-bold">0</span> Startup
              </span>
              <span className="stat-box">
                <span className="text-cyan font-bold">12.5ms</span> Load Time
              </span>
            </div>

            <div className="lazy-content-grid">
              <div className="lazy-sidebar-menu">
                <div className="lazy-menu-opt active">📁 Installed (12)</div>
                <div className="lazy-menu-opt">🔄 Updates</div>
                <div className="lazy-menu-opt">📋 Log</div>
                <div className="lazy-menu-opt">⚙️ Settings</div>
                <div className="lazy-help-hint text-xs mt-auto p-2 border-t border-border text-fg-dark">
                  Press &lt;Esc&gt; or &lt;q&gt; to close
                </div>
              </div>

              <div className="lazy-plugins-list scrollable">
                {initialPlugins.map((plugin) => (
                  <div key={plugin.name} className="plugin-item-card">
                    <div className="plugin-card-header">
                      <div className="flex items-center gap-2">
                        <Check size={14} className="text-green" />
                        <span className="font-semibold text-white">
                          {plugin.name}
                        </span>
                        <span className="text-xs px-1 bg-border rounded text-fg-dark">
                          {plugin.version}
                        </span>
                      </div>
                      <span className="text-xs text-yellow">
                        {plugin.time}ms
                      </span>
                    </div>
                    <div className="text-xs text-fg-dark mt-1">
                      {plugin.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. EDITOR / NEOTREE / TELESCOPE WORKSPACE VIEW */}
      {/* ========================================================================= */}
      {view === "editor" && (
        <div className="editor-view-container">
          {/* --- TOP TAB BUFFERLINE --- */}
          <div className="bufferline-bar">
            <div className="buffer-tabs-list flex flex-1 items-center overflow-x-auto gap-0.5">
              {openBuffers.map((path) => {
                const isActive = activeBufferPath === path;
                const fileName = path.split("/").pop() || "";
                return (
                  <div
                    key={path}
                    className={`buffer-tab ${isActive ? "active" : ""}`}
                    onClick={() => {
                      setActiveBufferPath(path);
                      setVimMode("NORMAL");
                    }}
                  >
                    <FileText
                      size={12}
                      className={isActive ? "text-cyan" : "text-fg-dark"}
                    />
                    <span className="text-xs truncate max-w-[120px]">
                      {fileName}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCloseBuffer(path);
                      }}
                      className="buffer-close-btn"
                    >
                      <X size={10} />
                    </button>
                  </div>
                );
              })}

              {openBuffers.length === 0 && (
                <div className="px-4 text-xs text-fg-dark italic">
                  No buffers open
                </div>
              )}
            </div>

            <div className="flex items-center px-4 gap-4 text-xs">
              <button
                onClick={() => setView("dashboard")}
                className="hover:text-blue flex items-center gap-1"
              >
                <RotateCcw size={12} /> Dashboard
              </button>
              <span className="text-fg-dark">|</span>
              <span
                className={`font-semibold ${vimMode === "NORMAL" ? "text-green" : vimMode === "INSERT" ? "text-blue" : "text-orange"}`}
              >
                -- {vimMode} --
              </span>
            </div>
          </div>

          {/* --- MAIN WORKSPACE GRID --- */}
          <div className="workspace-grid">
            {/* --- LEFT SIDEBAR (NEO-TREE) --- */}
            {sidebarOpen && (
              <div className="sidebar-neo-tree">
                <div className="sidebar-header">
                  <span className="font-bold text-white text-xs uppercase tracking-wider">
                    Neo-Tree
                  </span>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="close-btn text-fg-dark hover:text-white"
                  >
                    <X size={12} />
                  </button>
                </div>
                <div className="sidebar-contents scrollable">
                  {fileSystemState.map((node) => renderSidebarNode(node))}
                </div>
                <div className="p-2 border-t border-border text-[10px] text-fg-dark">
                  Press Space + e to Toggle
                </div>
              </div>
            )}

            {/* --- CENTRAL EDITOR OR TERMINAL VIEW --- */}
            <div className="central-editor-panel">
              {activeBufferPath ? (
                <div className="editor-textarea-wrapper">
                  {vimMode === "INSERT" ? (
                    <div className="insert-mode-editor-container">
                      <div className="insert-gutter">
                        {(bufferContents[activeBufferPath] || "")
                          .split("\n")
                          .map((_, idx) => (
                            <div key={idx} className="line-num-relative">
                              {idx + 1}
                            </div>
                          ))}
                      </div>
                      <textarea
                        ref={textareaRef}
                        className="native-textarea"
                        value={bufferContents[activeBufferPath] || ""}
                        onChange={handleTextareaChange}
                        onSelect={handleTextareaSelect}
                        onKeyDown={(e) => {
                          if (e.key === "Escape") {
                            e.preventDefault();
                            setVimMode("NORMAL");
                          }
                        }}
                        autoFocus
                      />
                    </div>
                  ) : (
                    <div className="treesitter-preview-container scrollable">
                      {renderTreesitterCode(
                        bufferContents[activeBufferPath] || "",
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div className="empty-workspace-screen">
                  <div className="text-center p-8 bg-bg-sidebar border border-border rounded max-w-sm">
                    <Zap size={32} className="text-blue mx-auto mb-4" />
                    <h3 className="font-bold text-white mb-2">
                      No Active File
                    </h3>
                    <p className="text-xs text-fg-dark mb-4">
                      Select a file from the sidebar Neo-Tree or press{" "}
                      <code className="text-orange font-bold">f</code> to search
                      files.
                    </p>
                    <button
                      onClick={() => {
                        setTelescopeType("files");
                        setTelescopeQuery("");
                        setTelescopeIndex(0);
                        setTelescopeOpen(true);
                      }}
                      className="px-3 py-1.5 bg-blue bg-opacity-20 hover:bg-opacity-35 text-blue rounded text-xs transition"
                    >
                      Find File
                    </button>
                  </div>
                </div>
              )}

              {/* --- MOCK TOGGLETERM DRAWER --- */}
              {terminalOpen && (
                <div className="terminal-drawer">
                  <div className="terminal-header">
                    <div className="flex items-center gap-2">
                      <Terminal size={14} className="text-green" />
                      <span className="font-semibold text-xs text-white">
                        ToggleTerm (Simulation)
                      </span>
                    </div>
                    <button
                      onClick={() => setTerminalOpen(false)}
                      className="close-btn text-fg-dark hover:text-white"
                    >
                      <X size={12} />
                    </button>
                  </div>

                  <div className="terminal-output-area scrollable">
                    {terminalHistory.map((line, idx) => (
                      <div key={idx} className="terminal-line pre-wrap">
                        {line}
                      </div>
                    ))}
                  </div>

                  <form
                    onSubmit={handleTerminalSubmit}
                    className="terminal-input-form"
                  >
                    <span className="terminal-prompt text-green font-bold">
                      ${" "}
                    </span>
                    <input
                      ref={terminalInputRef}
                      type="text"
                      className="terminal-input"
                      value={terminalInput}
                      onChange={(e) => setTerminalInput(e.target.value)}
                      placeholder="Type a command (neofetch, help, ls)..."
                    />
                  </form>
                </div>
              )}
            </div>
          </div>

          {/* --- BOTTOM LUALINE STATUSLINE --- */}
          <div className="lualine-bar">
            {/* Mode block */}
            <div
              className={`lualine-section mode-block ${
                vimMode === "NORMAL"
                  ? "mode-normal"
                  : vimMode === "INSERT"
                    ? "mode-insert"
                    : "mode-command"
              }`}
            >
              {vimMode}
            </div>

            {/* Git block */}
            <div className="lualine-section git-block">
              <span></span> main
            </div>

            {/* File info */}
            <div className="lualine-section file-block font-semibold text-white">
              {activeBufferPath ? activeBufferPath.split("/").pop() : "No File"}
            </div>

            <div className="flex-1" />

            {/* LSP / Diagnostics */}
            <div className="lualine-section lsp-block text-fg-dark">
              <span>⚙</span> Lsp [none]
            </div>

            {/* File stats */}
            <div className="lualine-section stats-block">utf-8 [unix]</div>

            {/* Cursor position */}
            <div className="lualine-section cursor-block">
              {cursorLine + 1}:{cursorCol + 1}
            </div>
          </div>

          {/* --- COMMAND MODE INPUT BAR --- */}
          {vimMode === "COMMAND" && (
            <div className="command-line-bar">
              <input
                ref={cmdInputRef}
                type="text"
                className="cmd-input-element"
                value={cmdInput}
                onChange={(e) => setCmdInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    e.preventDefault();
                    setVimMode("NORMAL");
                    setCmdInput("");
                  }
                }}
              />
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. TELESCOPE SEARCH MODAL */}
      {/* ========================================================================= */}
      {telescopeOpen && (
        <div className="telescope-overlay">
          <div className="telescope-window">
            {/* Results Title bar */}
            <div className="telescope-header">
              <div className="flex items-center gap-2">
                <Search size={16} className="text-blue" />
                <span className="font-bold text-white text-xs uppercase tracking-wide">
                  Telescope{" "}
                  {telescopeType === "files" ? "Find Files" : "Live Grep"}
                </span>
              </div>
              <span className="text-xs text-fg-dark">Press Esc to close</span>
            </div>

            {/* Results List */}
            <div className="telescope-results-list scrollable">
              {getFilteredFiles().map((file, idx) => {
                const isSelected = idx === telescopeIndex;
                return (
                  <div
                    key={file.path}
                    onClick={() => handleOpenFile(file.path)}
                    className={`telescope-row ${isSelected ? "selected" : ""}`}
                  >
                    <FileText size={14} className="text-cyan flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-white text-xs truncate">
                        {file.name}
                      </div>
                      <div className="text-[10px] text-fg-dark truncate">
                        {file.path}
                      </div>
                    </div>
                    {isSelected && (
                      <span className="text-xs text-orange font-bold uppercase mr-2">
                        Open
                      </span>
                    )}
                  </div>
                );
              })}

              {getFilteredFiles().length === 0 && (
                <div className="p-8 text-center text-xs text-fg-dark">
                  No files found matching query.
                </div>
              )}
            </div>

            {/* Search Input Bar */}
            <div className="telescope-input-area">
              <span className="telescope-prompt text-blue">&gt; </span>
              <input
                ref={telescopeInputRef}
                type="text"
                className="telescope-input-element"
                value={telescopeQuery}
                onChange={(e) => {
                  setTelescopeQuery(e.target.value);
                  setTelescopeIndex(0);
                }}
                placeholder={
                  telescopeType === "files"
                    ? "Search file names..."
                    : "Grep text content..."
                }
              />
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. GOODBYE VIEW */}
      {/* ========================================================================= */}
      {view === "goodbye" && (
        <div className="dashboard-container text-center">
          <Zap size={48} className="text-orange mx-auto mb-6 animate-pulse" />
          <h1 className="text-2xl font-bold text-white mb-2">
            Editor exited successfully
          </h1>
          <p className="text-sm text-fg-dark mb-6">
            Thank you for visiting Aditya Paul's Neovim themed portfolio!
          </p>
          <button
            onClick={() => setView("dashboard")}
            className="px-4 py-2 bg-blue bg-opacity-25 hover:bg-opacity-40 text-blue font-semibold rounded transition"
          >
            Restart Session
          </button>
        </div>
      )}

      {/* Styles local to the page components to avoid Tailwind dependencies */}
      <style jsx global>{`
        /* Global structure overrides */
        .app-container {
          position: relative;
          width: 100vw;
          height: 100vh;
          background-color: var(--bg-dark);
          color: var(--fg-main);
          font-family: var(--font-geist-mono), monospace;
          overflow: hidden;
        }

        .scrollable {
          overflow-y: auto;
          overflow-x: hidden;
        }

        /* Toast Styling */
        .toast-container {
          position: absolute;
          top: 1rem;
          right: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          z-index: 9999;
          pointer-events: none;
        }

        .toast-card {
          padding: 0.5rem 1rem;
          border-radius: 4px;
          font-size: 0.8rem;
          font-weight: bold;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          border: 1px solid var(--border);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
          animation: slideIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        .toast-info {
          background: var(--bg-panel);
          color: var(--blue);
        }
        .toast-success {
          background: var(--bg-panel);
          color: var(--green);
        }
        .toast-warn {
          background: var(--bg-panel);
          color: var(--yellow);
        }
        .toast-error {
          background: var(--bg-panel);
          color: var(--red);
        }

        /* Lazy.nvim Window */
        .lazy-manager-overlay {
          position: absolute;
          inset: 0;
          background-color: rgba(10, 10, 15, 0.6);
          backdrop-filter: blur(2px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 50;
        }

        .lazy-window {
          width: 80%;
          height: 80%;
          max-width: 800px;
          max-height: 600px;
          background: var(--bg-panel);
          border: 1px solid var(--border);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
          border-radius: 6px;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .lazy-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.75rem 1rem;
          background: var(--bg-dark);
          border-bottom: 1px solid var(--border);
          font-size: 0.85rem;
        }

        .lazy-stats-bar {
          display: flex;
          gap: 1.5rem;
          padding: 0.5rem 1rem;
          background: var(--bg-sidebar);
          border-bottom: 1px solid var(--border);
          font-size: 0.75rem;
        }

        .lazy-content-grid {
          display: flex;
          flex: 1;
          overflow: hidden;
        }

        .lazy-sidebar-menu {
          width: 180px;
          background: var(--bg-sidebar);
          border-right: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          padding: 0.5rem;
          gap: 0.25rem;
        }

        .lazy-menu-opt {
          font-size: 0.8rem;
          padding: 0.4rem 0.6rem;
          border-radius: 4px;
          cursor: pointer;
          color: var(--fg-main);
        }

        .lazy-menu-opt.active,
        .lazy-menu-opt:hover {
          background-color: rgba(122, 162, 247, 0.1);
          color: var(--blue);
        }

        .lazy-plugins-list {
          flex: 1;
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .plugin-item-card {
          padding: 0.75rem;
          background: var(--bg-dark);
          border: 1px solid var(--border);
          border-radius: 4px;
        }

        .plugin-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.8rem;
        }

        /* Editor Styles */
        .editor-view-container {
          display: flex;
          flex-direction: column;
          width: 100%;
          height: 100%;
          background: var(--bg-panel);
        }

        .bufferline-bar {
          height: 32px;
          background: var(--bg-sidebar);
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 0.5rem;
        }

        .buffer-tabs-list {
          display: flex;
          flex: 1;
          align-items: center;
          overflow-x: auto;
          gap: 0.125rem;
        }

        .buffer-tab {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0 0.75rem;
          height: 32px;
          background: var(--bg-dark);
          border-right: 1px solid var(--border);
          cursor: pointer;
          font-size: 0.75rem;
          color: var(--fg-dark);
          transition: background-color 0.15s;
        }

        .buffer-tab.active {
          background: var(--bg-panel);
          color: var(--fg-main);
          border-bottom: 1px solid transparent;
        }

        .buffer-close-btn {
          background: transparent;
          border: none;
          color: var(--fg-dark);
          cursor: pointer;
          padding: 1px;
          border-radius: 2px;
        }

        .buffer-close-btn:hover {
          background: var(--border);
          color: var(--red);
        }

        .workspace-grid {
          display: flex;
          flex: 1;
          overflow: hidden;
        }

        /* Sidebar Tree */
        .sidebar-neo-tree {
          width: 240px;
          background: var(--bg-sidebar);
          border-right: 1px solid var(--border);
          display: flex;
          flex-direction: column;
        }

        .sidebar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.5rem 0.75rem;
          border-bottom: 1px solid var(--border);
        }

        .sidebar-contents {
          flex: 1;
          padding: 0.5rem 0;
        }

        .sidebar-row {
          display: flex;
          align-items: center;
          width: 100%;
          padding: 0.25rem 0.5rem;
          background: transparent;
          border: none;
          font-family: inherit;
          font-size: 0.75rem;
          color: var(--fg-main);
          cursor: pointer;
          text-align: left;
          transition: background-color 0.1s;
        }

        .sidebar-row:hover,
        .sidebar-row.active {
          background-color: rgba(122, 162, 247, 0.08);
        }

        .sidebar-row.active {
          color: var(--blue);
        }

        .sidebar-chevron {
          width: 14px;
          display: flex;
          align-items: center;
          color: var(--fg-dark);
        }

        .sidebar-chevron-placeholder {
          width: 14px;
        }

        .sidebar-icon {
          margin-right: 0.5rem;
          display: flex;
          align-items: center;
        }

        .dir-icon {
          color: var(--blue);
        }
        .file-icon {
          color: var(--fg-dark);
        }
        .file-icon.active-text {
          color: var(--cyan);
        }

        .active-text {
          font-weight: 600;
        }

        /* Central Editor Gutter and Lines */
        .central-editor-panel {
          flex: 1;
          display: flex;
          flex-direction: column;
          position: relative;
          background: var(--bg-panel);
          overflow: hidden;
        }

        .editor-textarea-wrapper {
          flex: 1;
          position: relative;
          width: 100%;
          height: 100%;
          overflow: hidden;
        }

        .insert-mode-editor-container {
          display: flex;
          width: 100%;
          height: 100%;
          position: relative;
        }

        .insert-gutter {
          width: 50px;
          background: var(--bg-dark);
          color: var(--fg-dark);
          text-align: right;
          padding: 0.75rem 0.5rem 0 0;
          font-size: 0.8rem;
          line-height: 1.5;
          border-right: 1px solid var(--border);
          user-select: none;
        }

        .native-textarea {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          resize: none;
          color: var(--fg-main);
          font-family: var(--font-geist-mono), monospace;
          font-size: 0.8rem;
          line-height: 1.5;
          padding: 0.75rem;
          height: 100%;
          caret-color: var(--cursor);
        }

        .treesitter-preview-container {
          width: 100%;
          height: 100%;
          padding-top: 0.75rem;
          padding-bottom: 2rem;
          user-select: text;
        }

        .editor-line-row {
          display: flex;
          width: 100%;
          line-height: 1.5;
          min-height: 1.5em;
        }

        .line-number-gutter {
          width: 50px;
          text-align: right;
          padding-right: 0.75rem;
          color: var(--fg-dark);
          font-size: 0.8rem;
          user-select: none;
          border-right: 1px solid var(--border);
          background: var(--bg-dark);
          margin-right: 0.75rem;
        }

        .line-num-active {
          color: var(--yellow);
          font-weight: bold;
        }

        .line-num-relative {
          color: var(--fg-dark);
          opacity: 0.7;
        }

        .line-code-content {
          font-size: 0.8rem;
          white-space: pre-wrap;
          word-break: break-all;
          flex: 1;
        }

        .vim-block-cursor {
          background-color: var(--cursor);
          color: var(--bg-panel);
          animation: blink 1.2s step-end infinite;
        }

        @keyframes blink {
          50% {
            opacity: 0.3;
          }
        }

        /* Syntax Highlight Classes */
        .ts-h1 {
          font-size: 1.2rem;
          margin-bottom: 0.5rem;
        }
        .ts-h2 {
          font-size: 1.05rem;
          margin-top: 0.75rem;
          margin-bottom: 0.25rem;
        }
        .ts-h3 {
          font-size: 0.95rem;
          margin-top: 0.5rem;
        }

        .text-blue {
          color: var(--blue);
        }
        .text-purple {
          color: var(--purple);
        }
        .text-cyan {
          color: var(--cyan);
        }
        .text-orange {
          color: var(--orange);
        }
        .text-yellow {
          color: var(--yellow);
        }
        .text-green {
          color: var(--green);
        }
        .text-fg-main {
          color: var(--fg-main);
        }
        .text-fg-dark {
          color: var(--fg-dark);
        }

        .empty-workspace-screen {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          flex: 1;
        }

        /* Lualine Statusline */
        .lualine-bar {
          height: 22px;
          background: var(--bg-status);
          border-top: 1px solid var(--border);
          display: flex;
          align-items: center;
          font-size: 0.75rem;
          user-select: none;
        }

        .lualine-section {
          padding: 0 0.75rem;
          height: 100%;
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .mode-block {
          font-weight: bold;
          text-transform: uppercase;
          color: var(--bg-panel);
        }
        .mode-normal {
          background: var(--green);
        }
        .mode-insert {
          background: var(--blue);
        }
        .mode-command {
          background: var(--orange);
        }

        .git-block {
          background: rgba(86, 95, 137, 0.25);
          color: var(--fg-main);
        }
        .file-block {
          background: rgba(36, 40, 59, 0.6);
        }

        /* Command Line */
        .command-line-bar {
          position: absolute;
          bottom: 22px;
          left: 0;
          right: 0;
          height: 24px;
          background: var(--bg-dark);
          border-top: 1px solid var(--border);
          z-index: 40;
          display: flex;
          align-items: center;
          padding: 0 0.5rem;
        }

        .cmd-input-element {
          width: 100%;
          background: transparent;
          border: none;
          outline: none;
          color: var(--fg-main);
          font-family: inherit;
          font-size: 0.8rem;
        }

        /* Telescope Modal */
        .telescope-overlay {
          position: absolute;
          inset: 0;
          background-color: rgba(10, 10, 15, 0.55);
          backdrop-filter: blur(1.5px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 100;
        }

        .telescope-window {
          width: 70%;
          height: 70%;
          max-width: 650px;
          max-height: 480px;
          background: var(--bg-sidebar);
          border: 1px solid var(--blue);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.6);
          border-radius: 4px;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .telescope-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.5rem 0.75rem;
          background: var(--bg-dark);
          border-bottom: 1px solid var(--border);
        }

        .telescope-results-list {
          flex: 1;
          padding: 0.25rem 0;
        }

        .telescope-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.5rem 0.75rem;
          cursor: pointer;
          transition: background-color 0.1s;
        }

        .telescope-row.selected {
          background-color: rgba(122, 162, 247, 0.15);
          border-left: 2px solid var(--orange);
        }

        .telescope-input-area {
          display: flex;
          align-items: center;
          padding: 0.5rem 0.75rem;
          background: var(--bg-dark);
          border-top: 1px solid var(--border);
        }

        .telescope-prompt {
          font-weight: bold;
          margin-right: 0.5rem;
        }

        .telescope-input-element {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: var(--fg-main);
          font-family: inherit;
          font-size: 0.8rem;
        }

        /* ToggleTerm Terminal */
        .terminal-drawer {
          height: 250px;
          background: var(--bg-dark);
          border-top: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          z-index: 30;
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
        }

        .terminal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.4rem 0.75rem;
          background: var(--bg-sidebar);
          border-bottom: 1px solid var(--border);
        }

        .terminal-output-area {
          flex: 1;
          padding: 0.75rem;
          font-size: 0.75rem;
          line-height: 1.4;
          color: var(--fg-main);
          user-select: text;
        }

        .terminal-input-form {
          display: flex;
          align-items: center;
          padding: 0.4rem 0.75rem;
          background: var(--bg-status);
          border-top: 1px solid var(--border);
        }

        .terminal-prompt {
          margin-right: 0.25rem;
        }

        .terminal-input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: var(--fg-main);
          font-family: inherit;
          font-size: 0.75rem;
        }

        /* General Utilities */
        .close-btn {
          background: transparent;
          border: none;
          color: var(--fg-dark);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2px;
          border-radius: 4px;
          transition: background-color 0.15s;
        }

        .close-btn:hover {
          background-color: var(--border);
          color: var(--red);
        }

        .pre-wrap {
          white-space: pre-wrap;
        }

        .stat-box {
          background: var(--bg-dark);
          border: 1px solid var(--border);
          border-radius: 3px;
          padding: 0.15rem 0.5rem;
        }
      `}</style>
    </div>
  );
}
