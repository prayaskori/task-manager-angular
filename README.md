# Task Manager (Angular)

A simple task manager built with Angular. Demonstrates:
- **Custom directive** — `appOverdueHighlight` highlights overdue, incomplete tasks
- **Reactive Forms** — validated task creation form
- **Services** — `TaskService` centralizes all data access
- **Routing** — list / new-task / task-detail routes with route params
- **HttpClient** — full CRUD against a REST API

## Run it locally

```bash
npm install

# Terminal 1 — mock REST API (json-server), serves db.json at localhost:3000
npm run api

# Terminal 2 — Angular dev server
npm start
```

Then open `http://localhost:4200`.

## Project structure

```
src/app/
  components/
    task-list/     -- displays tasks, uses the directive, delete/toggle
    task-form/      -- reactive form to create a task
    task-detail/     -- routed detail view (route params)
  directives/
    overdue-highlight.directive.ts
  services/
    task.service.ts  -- HttpClient CRUD
  models/
    task.model.ts
db.json               -- mock API data (json-server)
```

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Angular task manager"
git branch -M main
git remote add origin https://github.com/prayaskori/task-manager-angular.git
git push -u origin main
```

## Notes

This uses `json-server` as a lightweight mock backend so the HttpClient calls
are real network requests, not stubbed data. For a production version, swap
the `apiUrl` in `task.service.ts` for a real backend.
