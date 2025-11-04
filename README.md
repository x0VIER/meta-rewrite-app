# Meta Rewrite App

This project provides a ready-to-use Docker Compose setup to run a React frontend and a FastAPI backend together in one environment. This setup is configured for both local development and cloud deployment.

## Folder Structure

The project follows the structure specified:

```
meta-rewrite-app/
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── package.json
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── App.js
│       ├── index.js
│       └── components/
│           ├── UploadArea.js
│           └── FileCard.js
├── docker-compose.yml
└── README.md
```

## Getting Started

### Prerequisites

You need to have **Docker** and **Docker Compose** installed on your system.

### Run the Application

1.  Navigate to the project root directory:
    \`\`\`bash
    cd meta-rewrite-app
    \`\`\`

2.  Build and start the containers with a single command:
    \`\`\`bash
    docker-compose up --build
    \`\`\`

This command will:
*   Build the `backend` image using the `backend/Dockerfile` and install dependencies from `requirements.txt`.
*   Build the `frontend` image using the `frontend/Dockerfile` and install dependencies from `package.json`.
*   Start both services, linking them via the Docker network.

### Access the Application

Once the services are running:

*   **Frontend (React)**: Access the application in your browser at [http://localhost:3000](http://localhost:3000)
*   **Backend API (FastAPI)**: Access the API directly at [http://localhost:8000](http://localhost:8000) (e.g., check status at [http://localhost:8000/api/status](http://localhost:8000/api/status))

### Deployment-Ready Configuration

The frontend is now configured to be **deployment-ready**.

*   **Internal Communication**: The `docker-compose.yml` passes the environment variable `REACT_APP_API_URL=http://backend:8000/api` to the frontend container. This allows the frontend to communicate with the backend using the internal Docker service name (`backend`), which is the correct pattern for cloud deployment.
*   **Local Fallback**: The frontend code in `frontend/src/App.js` includes a fallback to `http://localhost:8000/api` if the environment variable is not set, ensuring it still works if run outside of the Docker Compose environment (e.g., local `npm start`).

### Development Notes

*   **Volume Mounting**: The `volumes` section in `docker-compose.yml` mounts the local `backend` directory into the container, allowing for live code changes without rebuilding the image.
*   **Temporary Files**: Temporary files are stored in the `/tmp/metaapp` volume, which is shared between the host and the backend container.
