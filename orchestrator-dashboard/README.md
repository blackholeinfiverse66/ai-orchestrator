# OrchestratorCore v3 Dashboard

A modern, production-ready dashboard for monitoring and managing task routing in the OrchestratorCore v3 system. Built with React, TypeScript, and TailwindCSS.

![Dashboard Preview](https://via.placeholder.com/800x400/3B82F6/FFFFFF?text=OrchestratorCore+v3+Dashboard)

## 🚀 Features

### Task Simulator
- **Create and route tasks** with customizable JSON payloads
- **Real-time routing decisions** with confidence scores
- **Connector selection visualization** with reasoning
- **Retry logic testing** with fallback strategies

### Routing Logs
- **Comprehensive task history** with filtering and search
- **Real-time status monitoring** with automatic refresh
- **Detailed task execution timeline** with retry information
- **Pagination and sorting** for large datasets

### Insights & Analytics
- **Performance metrics dashboard** with trend analysis
- **Interactive charts** showing response times and success rates
- **Connector performance analysis** with reliability scores
- **Active alerts** and system health monitoring

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS with custom design system
- **Data Fetching**: React Query (TanStack Query)
- **Routing**: React Router v6
- **Charts**: Chart.js with React Chart.js 2
- **Icons**: Lucide React
- **Date Handling**: date-fns

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Setup Instructions

1. **Clone and navigate to the project**
   ```bash
   cd orchestrator-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   ```bash
   # Copy the example environment file
   cp .env.example .env
   
   # The default configuration uses mock API for development
   # No changes needed for local development
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default | Options |
|----------|-------------|---------|---------|
| `VITE_API_BASE_URL` | Backend API endpoint | `http://localhost:3000/api` | Any valid API URL |
| `VITE_USE_MOCK_API` | Use mock data instead of real API | `true` | `true`, `false` |
| `VITE_ENABLE_DEVTOOLS` | Enable React Query DevTools | `true` | `true`, `false` |
| `VITE_LOG_LEVEL` | Application logging level | `debug` | `debug`, `info`, `warn`, `error` |

### Mock API Mode

The application includes comprehensive mock API support for development and testing:

- **100+ sample routing logs** with realistic data
- **Simulated network delays** (1-3 seconds)
- **Dynamic routing decisions** based on task parameters
- **Performance metrics** with trend data
- **Connector health simulation**

### Production Setup

For production deployment, update your `.env` file:

```env
VITE_API_BASE_URL=https://your-api.com/api
VITE_USE_MOCK_API=false
VITE_ENABLE_DEVTOOLS=false
VITE_LOG_LEVEL=error
```

## 📱 Usage

### Task Simulator
1. Navigate to the **Task Simulator** page
2. Configure your task:
   - Select task type (email, notification, webhook, etc.)
   - Set priority level
   - Define payload in JSON format
   - Add metadata (source, user ID, tags)
3. Click **"Route Task"** to see routing decisions
4. View detailed results including:
   - Primary and fallback connectors
   - Confidence scores
   - Routing reasoning
   - Applied rules

### Routing Logs
1. Navigate to the **Routing Logs** page
2. Use filters to find specific tasks:
   - Search by trace ID or task type
   - Filter by status, priority, or connector
   - Set date ranges
3. Click **eye icon** to view task details
4. Use **play icon** to rerun failed tasks

### Insights Dashboard
1. Navigate to the **Insights** page
2. Monitor key metrics:
   - Total tasks processed
   - Success rates and response times
   - Active connector status
3. Analyze trends with interactive charts
4. Review connector performance table
5. Monitor active alerts

## 🏗️ Architecture

### Project Structure
```
src/
├── components/          # Reusable UI components
│   └── Layout/         # Layout components (Navbar, MainNav)
├── hooks/              # Custom React hooks
├── lib/                # Utility libraries
├── pages/              # Route components
├── services/           # API client and services
├── types/              # TypeScript type definitions
└── styles/             # Global styles and Tailwind config
```

### Key Components

- **API Client** (`services/api.ts`): Centralized API communication with mock support
- **React Query Setup** (`lib/queryClient.ts`): Data fetching configuration
- **Custom Hooks** (`hooks/`): Type-safe API interactions
- **Type Definitions** (`types/api.ts`): Comprehensive TypeScript types

### Data Flow

```
User Action → Custom Hook → API Client → React Query Cache → UI Update
     ↓              ↓           ↓              ↓              ↓
  Form Submit → useRouteTask → Mock/Real API → Query Invalidation → Re-render
```

## 🎨 Design System

### Custom TailwindCSS Classes

The application uses a custom design system with:

- **Color Palette**: Primary, success, warning, error variants
- **Component Classes**: `.card`, `.btn`, `.input`, `.table`, etc.
- **Status Badges**: Success, warning, error, pending states
- **Responsive Design**: Mobile-first approach

### Example Usage
```jsx
<div className="card">
  <div className="card-header">
    <h2 className="text-lg font-semibold">Title</h2>
  </div>
  <div className="card-body">
    <button className="btn-primary">Action</button>
  </div>
</div>
```

## 🔌 API Integration

### Backend Endpoints

The dashboard expects these API endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/tasks/route` | Route a new task |
| GET | `/api/routing_logs` | Get filtered routing logs |
| GET | `/api/tasks/{trace_id}` | Get detailed task information |
| GET | `/api/insights` | Get analytics and metrics data |
| GET | `/api/health` | Get system health status |
| POST | `/api/tasks/{trace_id}/rerun` | Rerun a failed task |

### Request/Response Examples

**Task Routing Request:**
```json
{
  "type": "email",
  "priority": "high",
  "payload": { "message": "Hello World" },
  "metadata": {
    "source": "dashboard",
    "user_id": "user-123"
  }
}
```

**Task Routing Response:**
```json
{
  "success": true,
  "data": {
    "trace_id": "trace-123",
    "routed_to": ["email-connector"],
    "routing_decision": {
      "primary_connector": "email-connector",
      "confidence_score": 0.95,
      "reasoning": "Task type matches email rules"
    },
    "estimated_duration": 1500
  }
}
```

## 🧪 Development

### Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking
npm run type-check

# Linting
npm run lint
```

### Development Features

- **Hot Module Replacement** (HMR) for instant updates
- **TypeScript strict mode** for type safety
- **ESLint configuration** for code quality
- **React Query DevTools** for debugging queries
- **Mock API** for independent development

## 📊 Performance

### Optimization Features

- **React Query caching** reduces unnecessary API calls
- **Code splitting** with React Router
- **Lazy loading** for large datasets
- **Optimistic updates** for better UX
- **Memoization** prevents unnecessary re-renders

### Monitoring

The dashboard includes built-in performance monitoring:

- **Response time tracking**
- **Success rate monitoring**
- **Error rate alerting**
- **Connector performance metrics**

## 🔒 Security

### Best Practices

- **Environment variables** for sensitive configuration
- **Input validation** on all forms
- **XSS protection** through React's built-in escaping
- **CORS configuration** for API security
- **TypeScript** for runtime type safety

## 🤝 Contributing

### Development Workflow

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/new-feature`
3. **Make your changes** with proper TypeScript types
4. **Add tests** for new functionality
5. **Run linting**: `npm run lint`
6. **Submit a pull request**

### Code Style

- **TypeScript strict mode** enabled
- **ESLint** configuration for consistency
- **Prettier** for code formatting
- **Conventional commits** for clear history

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React Team** for the excellent framework
- **Tailwind CSS** for the utility-first CSS framework
- **TanStack** for React Query
- **Chart.js** for data visualization
- **Lucide** for beautiful icons

## 📞 Support

For support and questions:

- **Documentation**: Check this README and code comments
- **Issues**: Create a GitHub issue for bugs or feature requests
- **Discussions**: Use GitHub Discussions for questions

---

**Built with ❤️ using modern web technologies**
