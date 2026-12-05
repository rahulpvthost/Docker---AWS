# SyncCode – Real-Time Collaborative Code Editor

SyncCode is a real-time collaborative code editor that allows multiple developers to write and edit code simultaneously from different locations. It provides a shared coding environment where changes made by one user are instantly synchronized with other connected users.

Built using React, Monaco Editor, Node.js, Socket.IO and Yjs, SyncCode focuses on real-time collaboration and a smooth code-editing experience. The application is containerized using Docker and uses AWS services for cloud deployment.

##  Features

- **Real-Time Collaboration:** Multiple users can work on the same code document simultaneously.
- **Live Synchronization:** Changes are synchronized instantly using Yjs and Socket.IO.
- **Code Editor:** Monaco Editor provides a VS Code-like editing experience.
- **Syntax Highlighting:** Supports syntax highlighting for different programming languages.
- **Shared Workspace:** Users can collaborate within a common coding environment.
- **Containerization:** Docker is used to package the application and its dependencies.
- **Cloud Infrastructure:** AWS ECR and ECS are used for container image management and deployment.

## Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Monaco Editor | Code editing interface |
| Node.js | Backend runtime |
| Express.js | Backend API |
| Socket.IO | Real-time communication |
| Yjs | Collaborative document synchronization |
| Docker | Application containerization |
| AWS ECR | Docker image storage |
| AWS ECS | Container deployment |

## 🏗️ System Architecture

SyncCode follows a client-server architecture where multiple users connect to a common backend server.

- **Frontend:** React and Monaco Editor provide the coding interface.
- **Real-Time Layer:** Yjs manages concurrent document changes, while Socket.IO transports synchronization updates.
- **Backend:** Node.js and Express.js handle server-side operations.
- **Containerization:** Docker packages the application into containers.
- **Cloud Deployment:** AWS ECR stores container images, and AWS ECS runs the containers.

### Architecture Diagram

![Docker and AWS Architecture]([./docs/images/docker-aws-architecture.png](https://chatgpt.com/s/m_6b1412ab81288191952e3a1404ff97be))

## 📂 Project Structure

```text
SyncCode/
│
├── Frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── Dockerfile
│
├── Backend/
│   ├── server.js
│   ├── package.json
│   └── Dockerfile
│
├── docs/
│   └── images/
│       └── docker-aws-architecture.png
│
├── .gitignore
└── README.md
```

*The folder structure may vary depending on the final implementation.*

## ⚙️ Getting Started

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd SyncCode
```

### 3. Install Backend Dependencies

```bash
cd Backend
npm install
```

### 4. Start the Backend

```bash
npm run dev
```

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd Frontend
npm install
```

### 6. Start the Frontend

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🐳 Docker

Docker is used to containerize the application so that it can run consistently across different environments.

The Docker workflow includes:

- Creating Dockerfiles.
- Building Docker images.
- Running containers.
- Managing application dependencies.
- Preparing images for cloud deployment.

## ☁️ AWS Deployment

AWS services are used to manage and deploy the containerized application.

**Amazon ECR (Elastic Container Registry)**
- Stores Docker images.
- Provides a repository for application images.
- Supports image management and versioning.

**Amazon ECS (Elastic Container Service)**
- Runs Docker containers.
- Manages task definitions.
- Deploys and manages application services.

## 🔮 Future Improvements

- User authentication and authorization.
- Private collaborative coding rooms.
- User presence and active participant indicators.
- Shared cursor positions.
- Persistent code storage.
- Code execution in isolated environments.

## 👨‍💻 Project Status

**Completed**

SyncCode is successfully developed with real-time collaborative code editing and cloud deployment using Docker and AWS.

## 📄 License

This project is intended for educational and learning purposes.
