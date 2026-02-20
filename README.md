# Sign Language Translator

An AI-powered web application that bridges communication gaps by translating between sign language and text in real-time. Use your camera to convert sign language gestures into text, or type text to see it displayed as sign language through an animated avatar.

![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3FCF8E?logo=supabase&logoColor=white)
[![Netlify Status](https://api.netlify.com/api/v1/badges/3843c15f-0d96-408e-939e-64b2bede86e8/deploy-status)](https://app.netlify.com/projects/sign-language-translator-ai/deploys)

## Live Demo

**[View Live Project](https://sign-language-translator-ai.netlify.app)**

## Features

- **Video Capture** — Access your camera to capture sign language gestures and convert them to text using AI recognition
- **Text to Sign Language** — Type text and watch an animated avatar display the corresponding sign language gestures word by word
- **Translation History** — View a session-based history of all your translations, stored persistently in the database
- **Session Management** — Each session is uniquely identified, keeping your translations organized
- **Responsive Design** — Clean, modern UI that works seamlessly across desktop and mobile devices

## Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | UI framework with hooks-based state management |
| **TypeScript** | Type-safe development |
| **Vite** | Fast build tool and dev server |
| **Tailwind CSS** | Utility-first styling |
| **Supabase** | Backend-as-a-Service (PostgreSQL database with Row Level Security) |
| **Lucide React** | Icon library |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm (comes with Node.js)
- A [Supabase](https://supabase.com/) account (free tier works)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/Abhishekpat/sign-language-translator.git
   cd sign-language-translator
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory:

   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Set up the database**

   Run the migration in your Supabase SQL editor (found in `supabase/migrations/`). This creates the `translations` table with Row Level Security policies.

5. **Start the development server**

   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

The output is generated in the `dist/` directory, ready for deployment.

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── VideoCapture.tsx        # Camera capture & sign recognition
│   │   ├── AvatarDisplay.tsx       # Animated sign language avatar
│   │   ├── TextInterface.tsx       # Text input/output interface
│   │   └── TranslationHistory.tsx  # Translation history sidebar
│   ├── lib/
│   │   ├── db.ts                   # Database operations
│   │   └── supabase.ts            # Supabase client config
│   ├── App.tsx                     # Main application component
│   ├── main.tsx                    # React entry point
│   └── index.css                   # Global styles (Tailwind)
├── supabase/
│   └── migrations/                 # Database schema migrations
├── index.html                      # HTML entry point
├── vite.config.ts                  # Vite configuration
├── tailwind.config.js              # Tailwind CSS configuration
└── package.json                    # Dependencies & scripts
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type checking |

## Deployment

This project is deployed on **Netlify** with continuous deployment from the `main` branch.

**Build settings:**
- Build command: `npm run build`
- Publish directory: `dist`

## License

This project is open source and available under the [MIT License](LICENSE).
