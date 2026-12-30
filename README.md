# CSE343 Web Development - Lab 10

Containerized Express + MongoDB Course API with Jest/Supertest health check and GitHub Actions CI, ready for deployment on Railway.

## Local Development & Docker

### Run unit tests
```bash
npm ci
npm test
```

### Build and run the backend container
```bash
docker build -t first-time .
docker run --rm -p 5000:5000 first-time
curl http://localhost:5000/api/health
```

### Run backend + MongoDB with Docker Compose
```bash
docker compose up --build
```
The API listens on `http://localhost:5000` and connects to MongoDB at `mongodb://mongo:27017/courses`.

## Environment Variables
- `PORT` (default `5000`)
- `MONGO_URI` (fallback `MONGODB_URI`) — MongoDB connection string

Copy `.env.example` to `.env` for local runs (`.env` is gitignored and dockerignored).

## Deploying on Railway (with Wait for CI)
1. Go to https://railway.com and log in with GitHub.
2. Click **New Project** -> **Deploy from GitHub repo** -> select `Fris233/lab-10-web`.
3. On the project canvas click **+ New** -> **Database** -> **MongoDB**.
4. Open the backend service -> **Variables** -> **New Variable**:
   - Name: `MONGO_URI`
   - Value: `${{MongoDB.MONGO_URL}}`
5. Apply/Deploy the change.
6. Open the backend service -> **Settings** -> **Networking** -> **Generate Domain** (use the detected port / `5000`).
7. Open the backend service -> **Settings** -> enable **Wait for CI** so Railway only deploys after the GitHub Actions `CI` workflow passes on `main`.
8. Visit `https://<your-app>.up.railway.app/api/health` and confirm it returns `{"status":"ok"}`.

### Testing "Wait for CI"
To watch Railway skip a failing commit:
1. Change `expect(res.statusCode).toBe(200)` to `500` in `app.test.js`, commit and push.
2. Confirm the GitHub Actions run fails (red ✗) and Railway shows the deployment skipped.
3. Revert the change, commit and push.
4. Confirm GitHub Actions passes (green ✓) and Railway deploys the commit.
