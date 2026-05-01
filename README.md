# 🌾 KrishiMitra AI – Smart Agricultural Marketplace

**KrishiMitra AI** is a production-grade, AI-powered agricultural marketplace platform connecting **Farmers**, **Buyers**, and **Administrators**. It provides real-time bidding, intelligent chatbot assistance, live market intelligence, and seamless digital transactions for agricultural products.

---

## ✨ Features

- **Multi-Role Dashboard** — Separate interfaces for Farmers, Buyers, and Admins with role-based access control.
- **AI-Powered Chat Assistant** — Google Generative AI chatbot providing agricultural guidance & market insights.
- **Real-Time Bidding System** — Dynamic bidding on crop listings with auction management & price discovery.
- **Market Intelligence** — Live Mandi prices, market trends, and agro-monitoring data.
- **Crop Marketplace** — Browse, list, search, and filter agricultural products by category, location, and price.
- **Secure KYC Verification** — Buyer identity verification with document uploads and compliance tracking.
- **Cloud File Storage** — Cloudinary integration for image uploads, crop photos, and document storage.
- **Admin Dashboard** — Comprehensive monitoring, user management, KYC approvals, and analytics.
- **Modern UI** — Dark theme with Tailwind CSS, Radix UI components, and smooth animations.

---

## 🏗 High-Level Architecture

### Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                       │
│  React 18 SPA (Farmer/Buyer/Admin Dashboards)               │
│  - Role-Based UI Rendering                                  │
│  - Real-Time State Management (Auth & UI Store)             │
└────────────────────┬────────────────────────────────────────┘
                     │ HTTP/REST API
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                    API GATEWAY LAYER                         │
│              Express.js Server (Port 5000)                   │
│  - JWT Authentication & Authorization                       │
│  - Request Validation & Error Handling                       │
│  - CORS & Security Middleware                                │
│  - Rate Limiting & Request Throttling                        │
└────────┬──────────┬──────────┬──────────┬──────────┬─────────┘
         │          │          │          │          │
    ┌────▼──┐  ┌───▼──┐  ┌──▼────┐  ┌──▼────┐  ┌───▼────┐
    │ Auth  │  │ User │  │ Crop  │  │Bidding│  │ Chat   │
    │Module │  │Module│  │Module │  │Module │  │Module  │
    └───────┘  └──────┘  └───────┘  └───────┘  └────────┘
    
    ┌────────┐  ┌────────┐  ┌──────────┐  ┌─────────┐
    │   AI   │  │ Market │  │  Agro    │  │ Upload  │
    │ Module │  │ Module │  │  Module  │  │ Module  │
    └────────┘  └────────┘  └──────────┘  └─────────┘
         │          │          │          │          │
         └────┬─────┴──────────┴──────────┴──────┬───┘
              │
         ┌────▼────────────────────────────────────┐
         │      BUSINESS LOGIC & SERVICES          │
         │  - Crop Listing & Search                │
         │  - Bidding Auction Logic                │
         │  - Payment & Purchase Workflow          │
         │  - KYC Verification Process             │
         │  - Notification System                  │
         │  - Admin Operations                     │
         └────┬───────────────────────────────────┘
              │
    ┌─────────┼─────────┬──────────┬───────────┐
    │         │         │          │           │
    ▼         ▼         ▼          ▼           ▼
┌───────┐ ┌──────────┐ ┌───────┐ ┌─────────┐ ┌──────┐
│MongoDB│ │Cloudinary│ │Google │ │Node-Cron│ │Other │
│  ORM  │ │   CDN    │ │  AI   │ │  Cron   │ │ APIs │
│Prisma │ │ (Images) │ │(Gemini)│ │(Bid     │ │ Gov  │
│       │ │(Docs)    │ │       │ │Expiry)  │ │ APIs │
└───────┘ └──────────┘ └───────┘ └─────────┘ └──────┘
  DATA     FILE/CDN     AI SERVICE   SCHEDULER  EXTERNAL
  LAYER     STORAGE     INTEGRATION  TASKS      SERVICES
```

### System Components

| Component | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React 18 | User interfaces for Farmer/Buyer/Admin roles |
| **API Gateway** | Express.js | RESTful API endpoints, middleware, routing |
| **Business Logic** | Node.js Modules | Core platform features (auth, bidding, chat, etc.) |
| **Database** | MongoDB + Prisma | Data persistence and ORM |
| **File Storage** | Cloudinary | Image & document hosting |
| **AI Services** | Google Gemini | Agricultural Q&A, market insights chatbot |
| **Task Queue** | Node-Cron | Scheduled jobs (bid expiry, notifications) |
| **Authentication** | JWT Tokens | Stateless API security |

---

## 🛠 Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 18, JavaScript, Tailwind CSS, Radix UI, Axios, React Router |
| **Backend** | Node.js, Express.js, MongoDB, Prisma ORM |
| **AI** | Google Generative AI (Gemini) |
| **Storage** | Cloudinary (Image & Document CDN) |
| **Authentication** | JWT (JSON Web Tokens) |
| **Security** | Bcryptjs (password hashing), CORS, Rate Limiting |
| **Task Scheduling** | Node-Cron (bid expiry, notifications) |
| **Language** | JavaScript (Node.js & React) |

---

## 📁 Project Structure

```
KrishiMitra_AI_Backend/
├── backend/                    # Express API Server
│   ├── src/
│   │   ├── app.js              # Express app setup
│   │   ├── config/             # Environment & Database config
│   │   ├── middleware/         # Auth, Error handling, Validation
│   │   ├── modules/            # Domain-driven feature modules
│   │   │   ├── auth/           # Authentication (login, register, JWT)
│   │   │   ├── user/           # User profile & management
│   │   │   ├── crop/           # Crop listing & management
│   │   │   ├── bidding/        # Bidding system & auctions
│   │   │   ├── chat/           # Real-time messaging
│   │   │   ├── ai/             # AI chatbot integration
│   │   │   ├── market/         # Market prices & data
│   │   │   ├── agro/           # Agricultural monitoring
│   │   │   └── upload/         # File upload handlers
│   │   └── utils/              # Utilities, error classes, cron jobs
│   ├── prisma/
│   │   ├── schema.prisma       # MongoDB Prisma schema
│   │   ├── migrations/         # Database migrations
│   │   └── seed.js             # Seed initial data
│   ├── package.json
│   └── README.md
│
├── frontend/                   # React Application
│   ├── public/                 # Static assets
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   │   ├── ai/             # AI Assistant widget
│   │   │   ├── common/         # Shared components
│   │   │   ├── crops/          # Crop-related components
│   │   │   ├── layout/         # Layout wrappers
│   │   │   └── ui/             # Base UI (Radix UI)
│   │   ├── hooks/              # Custom React hooks
│   │   ├── lib/                # Utilities, API client, i18n
│   │   ├── pages/              # Route pages
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── FarmerDashboard.jsx
│   │   │   ├── BuyerDashboard.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── MarketplacePage.jsx
│   │   │   ├── AIChatPage.jsx
│   │   │   ├── MandiPricesPage.jsx
│   │   │   ├── KycPage.jsx
│   │   │   └── ...
│   │   ├── store/              # Global state (authStore, uiStore)
│   │   ├── App.js              # Root component & routing
│   │   └── index.js            # Entry point
│   ├── package.json
│   └── README.md
│
├── .gitignore
├── README.md                   # This file
└── package.json               # Root workspace (if monorepo)
```

---

## 🎯 Key Modules

### Backend Modules

| Module | Purpose | Key Features |
| :--- | :--- | :--- |
| **auth** | User authentication | Login, Register, JWT tokens, Password reset |
| **user** | User management | Profile update, KYC documents, Role management |
| **crop** | Crop listings | Create, update, delete crop listings with images |
| **bidding** | Auction system | Place bids, auction expiry, winner notification |
| **chat** | Messaging | Real-time chat, conversation history, notifications |
| **ai** | Chatbot | Gemini AI prompts, agricultural Q&A, market insights |
| **market** | Market data | Mandi prices, market trends, price forecasting |
| **agro** | Farm monitoring | Weather data, soil conditions, crop health alerts |
| **upload** | File handling | Image uploads to Cloudinary, document storage |

### Frontend Pages

| Page | Role | Purpose |
| :--- | :--- | :--- |
| **LoginPage** | All | User authentication |
| **RegisterPage** | All | New account creation |
| **FarmerDashboard** | Farmer | Crop management, listing, earnings |
| **BuyerDashboard** | Buyer | Bid history, purchases, wishlist |
| **AdminDashboard** | Admin | KYC approvals, user management, analytics |
| **MarketplacePage** | All | Browse crops, search, filter |
| **AIChatPage** | All | AI chatbot assistance |
| **MandiPricesPage** | All | Live market prices |
| **KycPage** | Buyer | KYC document submission |
| **CropDetailPage** | All | Detailed crop info & bidding |
| **ChatsPage** | All | Direct messaging |

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and npm
- **MongoDB** database (local or cloud)
- **Cloudinary** account (for image uploads)
- **Google Generative AI API key** (for chatbot)

### 1. Clone & Setup

```bash
# Clone the repository
git clone https://github.com/13krsnaa/KrishiMitra_AI.git
cd KrishiMitra_AI_Backend

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Environment Setup

Create `.env` file in the **backend** folder:

```env
# Database
DATABASE_URL=mongodb+srv://user:password@cluster.mongodb.net/krishimitra

# JWT Secret
JWT_SECRET=your_super_secret_jwt_key_here

# Google AI
GOOGLE_AI_API_KEY=your_google_generative_ai_api_key

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Server
PORT=5000
NODE_ENV=development
```

### 3. Database Setup

```bash
cd backend

# Generate Prisma client
npx prisma generate

# Create/sync MongoDB collections
npx prisma db push

# (Optional) Seed initial data
npm run seed
```

### 4. Run Services

**Backend** (Terminal 1):
```bash
cd backend
npm run dev
```
API Server runs on `http://localhost:5000`

**Frontend** (Terminal 2):
```bash
cd frontend
npm start
```
Frontend runs on `http://localhost:3000`

---

## 📋 API Endpoints Overview

### Authentication
- `POST /api/auth/register` — User registration
- `POST /api/auth/login` — User login
- `POST /api/auth/logout` — User logout
- `POST /api/auth/refresh-token` — Refresh JWT

### Users
- `GET /api/user/profile` — Get user profile
- `PUT /api/user/profile` — Update profile
- `POST /api/user/kyc` — Submit KYC documents

### Crops
- `GET /api/crop` — List all crops
- `POST /api/crop` — Create crop listing
- `GET /api/crop/:id` — Get crop details
- `PUT /api/crop/:id` — Update crop
- `DELETE /api/crop/:id` — Delete crop

### Bidding
- `POST /api/bidding/place-bid` — Place a bid
- `GET /api/bidding/my-bids` — Get user's bids
- `PUT /api/bidding/accept-bid/:id` — Accept bid (farmer)
- `PUT /api/bidding/reject-bid/:id` — Reject bid (farmer)

### Chat
- `POST /api/chat/message` — Send message
- `GET /api/chat/conversations` — List conversations
- `GET /api/chat/messages/:conversationId` — Get message history

### AI
- `POST /api/ai/chat` — Send prompt to chatbot
- `GET /api/ai/suggestions` — Get AI suggestions

### Market
- `GET /api/market/prices` — Get Mandi prices
- `GET /api/market/trends` — Get market trends

---

## 👥 User Roles

| Role | Dashboard | Permissions |
| :--- | :--- | :--- |
| **FARMER** | Farmer Dashboard | Create/manage crop listings, view bids, manage sales |
| **BUYER** | Buyer Dashboard | Place bids, make purchases, access KYC |
| **ADMIN** | Admin Dashboard | Approve KYC, manage users, view analytics |

---

## 🔐 Security Features

- **JWT Authentication** — Secure token-based API access
- **Password Hashing** — Bcryptjs encryption for passwords
- **CORS Protection** — Cross-origin request validation
- **Rate Limiting** — API throttling to prevent abuse
- **Role-Based Access** — Endpoint authorization by user role
- **Document Verification** — KYC compliance tracking

---

## 📊 Database Schema (Key Models)

- **User** — Farmers, Buyers, Admins with KYC data
- **Crop** — Listings with images, pricing, status
- **Bid** — Auction bids with status tracking
- **Purchase** — Order history & payment tracking
- **Chat** — Messages, conversations, timestamps
- **Notification** — User notifications & alerts

---

## 🛣 Development Workflow

### Backend Development

```bash
cd backend

# Install new dependency
npm install <package-name>

# Run database migrations
npx prisma db push

# View database studio
npx prisma studio

# Generate Prisma client after schema changes
npx prisma generate
```

### Frontend Development

```bash
cd frontend

# Install new dependency
npm install <package-name>

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is open-source and available under the **MIT License**.

---

## 📞 Support & Contact

For issues, feature requests, or questions:
- Open an issue on GitHub
- Contact the development team

---

<p align="center">
  <strong>Built with ❤️ for Indian Agriculture</strong>
</p>

<p align="center">
  <em>Connecting Farmers. Empowering Buyers. Growing Together.</em>
</p>
