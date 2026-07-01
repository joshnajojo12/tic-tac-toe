# Tic-Tac-Toe

A modern, two-player Tic-Tac-Toe game built with **React.js** and **Vite**. Features a clean glassmorphism UI, smooth animations, persistent statistics, and optional sound effects.

![Tic-Tac-Toe Screenshot](./screenshots/game-preview.png)

> **Note:** Add your own screenshot to the `screenshots/` folder and update the path above.

## Features

### Core Gameplay
- Two-player local game (X and O)
- Turn indicator showing whose move it is
- Accurate win detection with highlighted winning line
- Draw detection when the board is full
- Restart button to start a new round
- Moves blocked after the game ends
- Occupied squares cannot be overwritten

### Bonus Features
- Move counter for each round
- Persistent game statistics (X Wins, O Wins, Draws)
- Statistics survive board restarts
- Smooth mark and winning animations
- Responsive layout (desktop, tablet, mobile)
- Hover effects on interactive squares
- Dark and light mode toggle
- Optional sound effects (easily disabled via toggle)

## Technologies Used

- [React 19](https://react.dev/) — UI library with functional components and Hooks
- [Vite 8](https://vitejs.dev/) — Fast build tool and dev server
- [CSS3](https://developer.mozilla.org/en-US/docs/Web/CSS) — Glassmorphism design, animations, responsive layout
- [Google Fonts — Poppins](https://fonts.google.com/specimen/Poppins) — Modern typography
- [Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API) — Lightweight optional sound effects

## Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/tic-tac-toe.git
cd tic-tac-toe
```

2. Install dependencies:

```bash
npm install
```

## How to Run

Start the development server:

```bash
npm run dev
```

Open the URL shown in your terminal (usually `http://localhost:5173`).

### Other Commands

```bash
npm run build    # Production build
npm run preview  # Preview production build locally
```

## Project Structure

```
tic-tac-toe/
├── src/
│   ├── components/
│   │   ├── Board.jsx
│   │   ├── Square.jsx
│   │   ├── Status.jsx
│   │   ├── RestartButton.jsx
│   │   └── Header.jsx
│   ├── utils/
│   │   ├── gameLogic.js
│   │   └── sounds.js
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── public/
├── package.json
└── README.md
```

## Live Demo

🔗 **[View Live Demo](https://your-demo-url.vercel.app)**

> Replace with your Vercel deployment URL after publishing.

## GitHub Repository

📦 **[View on GitHub](https://github.com/your-username/tic-tac-toe)**

> Replace with your actual repository URL.

## License

This project is open source and available for learning purposes.
