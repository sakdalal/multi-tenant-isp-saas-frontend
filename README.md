# ISP SaaS – Frontend

A modern and responsive web dashboard for managing Internet Service Provider (ISP) operations. Built using **React.js and Vite**, this frontend communicates with a Spring Boot REST API to provide customer management, subscription management, billing, payments, complaint tracking, and business analytics.

## 🚀 Features

- **Authentication:** Secure login integrated with JWT authentication.
- **Dashboard:** Visual representation of business performance and key metrics.
- **Customer Management:** View, add, update, and manage ISP customers.
- **Internet Plans:** Manage subscription plans, pricing, and internet speeds.
- **Billing:** Generate and view customer bills.
- **Payments:** Track customer payment records.
- **Complaint Management:** View complaints, assign employees, and update complaint statuses.
- **Employee Management:** Manage employee-related operations.
- **Analytics:** Revenue charts, customer growth, complaint statistics, and popular plans.
- **Role-Based Access:** Interface restrictions based on user roles.
- **Responsive UI:** Dashboard designed for a smooth user experience across screen sizes.
- **API Integration:** Axios-based communication with the backend REST APIs.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend library |
| Vite | Development and build tool |
| JavaScript | Application logic |
| HTML5 | Structure |
| CSS3 | Styling |
| Bootstrap | UI styling |
| Axios | API integration |
| React Hooks | State and lifecycle management |
| Recharts | Dashboard visualizations |

## 🏗️ Project Structure

```text
src/
│
├── components/      # Reusable UI components
├── pages/           # Application pages
├── services/        # API services
├── assets/          # Images and static assets
├── hooks/           # Custom React hooks
├── context/         # Application context
├── App.jsx          # Main application
└── main.jsx         # Application entry point
```

*Adjust the structure above to match the actual folders in the repository.*

## ⚙️ Getting Started

### Prerequisites

- Node.js
- npm
- Backend API running locally or a deployed backend URL

### 1. Clone the repository

```bash
git clone https://github.com/sakdalal/multi-tenant-isp-saas-frontend.git
cd multi-tenant-isp-saas-frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:8080
```

For production, replace the URL with your deployed backend API URL.

### 4. Start the development server

```bash
npm run dev
```

The application will be available at the local URL provided by Vite.

### 5. Build for production

```bash
npm run build
```

## 🔗 Backend Integration

The frontend communicates with the Spring Boot backend through REST APIs using Axios.

Key integrations include:

- Authentication and JWT token handling.
- Customer and subscription management.
- Billing and payment operations.
- Complaint management.
- Dashboard analytics.
- Company-specific data access.

## ☁️ Deployment

- Frontend: Vercel
- Backend API: Render

## 🖥️ Live Demo

[Open ISP SaaS Application](https://multi-tenant-isp-saas-frontend.vercel.app/login)

## 🎯 Learning Outcomes

- Developed a complete React-based dashboard.
- Integrated frontend components with REST APIs.
- Implemented authentication token handling.
- Built reusable components and dashboard visualizations.
- Managed application state using React Hooks.
- Worked with environment variables and production deployment.

## 👩‍💻 Author

**Sakshi Dalal**

- GitHub: https://github.com/sakdalal

---

If you find this project useful, feel free to explore the repository!


# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
