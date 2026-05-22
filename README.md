## Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v16.0.0 or higher recommended)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)

## Developer Setup
### Install dependencies:
   Run the following command in the project root to install all required packages.
   ```bash
   npm install
   ```

## Running the Application

To start the local development server for the frontend:

```bash
npm run dev
```

To start the backend API server separately:

```bash
npm run server
```

To run both the frontend and backend together in development:

```bash
npm run dev:full
```

Once the frontend starts, open your browser and navigate to `http://localhost:5173`.

The admin login credentials are:
- Email: `Stackly@gmail.com`
- Password: `Dh@nush1234`

## Building for Production

To create a production-ready build of the application:

```bash
npm run build
```

This will generate an optimized build in the `dist` folder. You can preview the production build locally by running:

```bash
npm run preview
```

## Project Structure

- `src/assets/` - Contains static assets like images and icons (e.g., login/signup covers).
- `src/components/` - Contains the modular React components (`LeftPanel.jsx`, `LoginForm.jsx`, `SignUpForm.jsx`, `ForgotPasswordForm.jsx`).
- `src/App.jsx` - The main application component that manages state and form routing.
- `src/index.css` - Global CSS containing styling, variables, and animations.
- `src/main.jsx` - The React application entry point.

## Technologies Used
- React (Hooks, State Management)
- Vite (Build Tool & Dev Server)
- Lucide React (Icons)
- Vanilla CSS (Custom Design System, Flexbox, CSS Variables)
