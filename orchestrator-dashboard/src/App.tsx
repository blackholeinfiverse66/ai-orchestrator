// Main App component with routing

import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { TaskSimulator } from './pages/TaskSimulator';
import { RoutingLogs } from './pages/RoutingLogs';
import { Insights } from './pages/Insights';
import SettingsPage from './pages/Settings';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<TaskSimulator />} />
        <Route path="/logs" element={<RoutingLogs />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </Layout>
  );
}

export default App;
