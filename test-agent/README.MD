# 🛡️ Zangoh AI Supervisor Workstation

A premium, production-ready workstation designed for human supervisors to monitor, intervene, and configure AI-powered customer service agents. This system provides real-time oversight of customer interactions, advanced AI parameter tuning, and a sophisticated response template management system.

---

## 🌟 Key Features

- **Real-time Monitoring**: Live dashboard with critical metrics (CSAT, Response Time, Escalation Rate) and active conversation tracking.
- **Human Intervention**: Seamless "Take Over" mechanism allowing supervisors to step into AI conversations instantly.
- **AI Configuration**: Fine-tune agent parameters like Top-P, Speed, Personality, and Stability via a dedicated configuration interface.
- **Template Management**: Create, edit, and use sophisticated response templates with variable substitution (e.g., `{{user_name}}`).
- **Deep Analytics**: Dedicated analysis dashboard for high-level reporting on weekly trends, common issues, and agent performance.
- **Modern UI/UX**: High-end design matching Figma specifications exactly, built with Chakra UI and smooth animations.

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 18
- **Styling**: Chakra UI (Modern Design System)
- **Charts**: Recharts (Dynamic Visualization)
- **Icons**: React Icons (Feather Icons)
- **Networking**: Axios + WebSocket

### Backend
- **Framework**: Spring Boot 3.4.0
- **Language**: Java 21 (Compatible with Java 25)
- **Database**: MySQL 8.0
- **Persistence**: Spring Data JPA + Hibernate
- **Real-time**: Spring WebSocket (Raw implementation)

---

## 📁 Project Structure

```text
test-agent/
├── backend/                        <- Spring Boot Backend
│   ├── src/main/java/com/zangoh/workstation/
│   │   ├── config/                 <- CORS, WebSocket, and Security Config
│   │   ├── controller/             <- REST API Endpoints
│   │   ├── model/                  <- JPA Entities (Conversation, Agent, Customer, etc.)
│   │   ├── repository/             <- Data Access Layer
│   │   ├── service/                <- Business Logic Layer
│   │   ├── init/                   <- Data Seeding & Initialization
│   │   └── websocket/              <- Real-time Broadcast Handlers
│   └── src/main/resources/
│       ├── application.properties   <- System Configuration
│       └── data.sql                <- SQL Seed Data (Auto-runs)
│
└── frontend/                       <- React Frontend
    ├── src/
    │   ├── api/                    <- Axios API Clients
    │   ├── components/             <- Reusable UI Components (Sidebar, Header, Modals)
    │   ├── context/                <- Global State (AppData, WebSocket Context)
    │   ├── pages/                  <- Main Screen Components (Dashboard, Chat, Config)
    │   └── theme.js                <- Custom Chakra UI Design Tokens
    └── public/                     <- Static Assets
```

---

## 🚀 Setup & Installation

### Prerequisites
- **Node.js**: v18 or later
- **Java**: JDK 21 or later
- **MySQL**: v8.0 or later

### 1. Database Setup
1. Create a MySQL database:
   ```sql
   CREATE DATABASE zangoh_workstation;
   ```
2. Update `backend/src/main/resources/application.properties` with your MySQL credentials:
   ```properties
   spring.datasource.username=root
   spring.datasource.password=your_password
   ```

### 2. Running the Backend
Due to Java version sensitivities (Java 21 vs 25), use the following steps for a robust start:

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Compile and copy dependencies:
   ```bash
   ./mvnw clean compile
   ./mvnw dependency:copy-dependencies -DoutputDirectory=target/lib
   ```
3. Run the application directly:
   ```bash
   java -cp "target/classes;target/lib/*" com.zangoh.workstation.WorkstationApplication
   ```
*The backend will automatically seed the database with sample conversations and agents on the first run.*

### 3. Running the Frontend
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```
*Access the workstation at [http://localhost:3000](http://localhost:3000)*

---

## 📈 Analysis & Metrics

The system tracks several key performance indicators:
- **CSAT (Customer Satisfaction)**: Derived from AI sentiment analysis of messages.
- **Response Time**: Real-time tracking of AI and human response latency.
- **Escalation Rate**: Percentage of conversations requiring human supervisor takeover.
- **Agent Performance**: Comparative metrics across different AI agent types (CSR, Sales, Support, Billing).

---

## 🤝 Support
For any questions or issues regarding the Zangoh AI Workstation, please reach out to the development team.
