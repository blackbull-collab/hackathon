# Apocalypse Alarm Control Panel
<img width="1853" height="917" alt="image" src="https://github.com/user-attachments/assets/d1e5b9c8-b002-4db0-a5b6-8932c60ad4d0" />



A full-stack web application featuring an alarm clock with apocalyptic-themed interruptions.

1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the server:
   ```
   npm start
   ```
   The server will run on http://localhost:5000

### Frontend Setup

1. Navigate to the frontend directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm start
   ```
   The app will open at http://localhost:3000

## Project Structure

```
apocalypse-alarm-control-panel/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── api.js
│   │   └── App.js
│   └── package.json
└── backend/
    ├── database/
    ├── models/
    ├── routes/
    └── server.js


## Local Development

### 1) Install dependencies

```bash
cd backend
npm install

cd ../frontend
npm install
```

### 2) Start backend (API)

```bash
cd backend
npm run dev
```

The backend will run on **http://localhost:4000**.

### 3) Start frontend

```bash
cd frontend
npm run dev
```

The frontend will run on **http://localhost:5173**.



---

## API Endpoints

- `POST /alarm/set` - Set/update the alarm time
- `GET /alarm` - Get current alarm state
- `POST /alarm/stop` - Stop the current alarm
- `GET /popup` - Get a random interruption message


