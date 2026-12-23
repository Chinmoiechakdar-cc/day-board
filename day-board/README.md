# Day Board — React Single-Page App

A responsive daily task board built with **React** and **Vite**. It demonstrates reusable components, props, state, effects, list rendering, filtering, and browser Local Storage.

## Features

- Add a task.
- Mark a task as complete or active.
- Delete individual tasks.
- Filter tasks by All, Active, and Done.
- Clear all completed tasks.
- Save tasks in Local Storage so they remain after refreshing the page.
- Responsive layout for desktop and mobile screens.

## Component structure

- `App.jsx` — main parent component; owns the tasks and active filter state.
- `Header.jsx` — displays the app title and current date.
- `TaskForm.jsx` — accepts a new task and sends it to the parent using `onAddTask`.
- `FilterTabs.jsx` — lets the user choose All, Active, or Done.
- `TaskList.jsx` — displays the visible tasks using `.map()`.
- `TaskItem.jsx` — displays one task and its complete/delete controls.
- `Footer.jsx` — displays task counts and clears completed tasks.

## React concepts used

- **Components:** the interface is split into small reusable components.
- **Props:** task information and event-handler functions are passed from parent to child components.
- **useState:** stores the task list, input value, and selected filter.
- **useEffect:** writes the task list to Local Storage whenever it changes.
- **List rendering:** `.map()` creates a `TaskItem` for each task.
- **Filtering:** `.filter()` displays only tasks matching the selected filter.

## Run locally

1. Install Node.js (LTS) from https://nodejs.org/.
2. Extract this project ZIP.
3. Open the extracted `day-board` folder in VS Code.
4. Open the VS Code terminal: **Terminal → New Terminal**.
5. Install the packages:

   ```bash
   npm install
   ```

6. Start the development server:

   ```bash
   npm run dev
   ```

7. Open the local address shown in the terminal (usually `http://localhost:5173`).

## Build for deployment

Run:

```bash
npm run build
```

Vite creates the production website in the `dist` folder.

## Deploy using Netlify

1. Push this project to a GitHub repository.
2. Open https://app.netlify.com/ and sign in.
3. Select **Add new site → Import an existing project**.
4. Connect GitHub and select your repository.
5. Set **Build command** to `npm run build`.
6. Set **Publish directory** to `dist`.
7. Select **Deploy**. Copy your live website URL after deployment.

## Submission

- Live app URL: [Paste your deployed website URL here]
- GitHub repository: [Paste your GitHub repository URL here]
