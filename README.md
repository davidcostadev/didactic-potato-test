## Todo Fullstack Challenge

A simple full‑stack TODO app built with React (Vite) and Express, using json-server as a mock database.

### Quick Start

```bash
# Install dependencies
npm install

# Run client + API server + json-server together
npm run dev
```

- Client: http://localhost:5173
- API server: http://localhost:3001
- Mock DB (json-server): http://localhost:4000

Open http://localhost:5173 to use the app.

### Scripts

```bash
# Client only (Vite)
npm run dev:client

# API server only (Express)
npm run dev:server

# Mock DB only (json-server)
npm run dev:json
```

### Environment

- PORT: Port for the Express server (default 3001)
- JSON_SERVER_URL: Base URL for the proxy to the mock DB (default http://localhost:4000)

### API Endpoints

Base URL: http://localhost:3001/api

- GET    /api/todos
- POST   /api/todos
- PATCH  /api/todos/:id
- PUT    /api/todos/:id
- DELETE /api/todos/:id

Health check: GET http://localhost:3001/health

### cURL Examples

```bash
# List todos
curl -s http://localhost:3001/api/todos

# Create a todo
curl -s -X POST http://localhost:3001/api/todos \
  -H 'Content-Type: application/json' \
  -d '{"title":"Buy milk"}'

# Patch a todo
curl -s -X PATCH http://localhost:3001/api/todos/1 \
  -H 'Content-Type: application/json' \
  -d '{"title":"Buy milk and eggs","completed":true}'

# Delete a todo
curl -s -X DELETE http://localhost:3001/api/todos/1
```

### Structure

- Client: `src/client`
- Server: `src/server`
