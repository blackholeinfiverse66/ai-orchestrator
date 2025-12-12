// Main navigation between sections

import { NavLink } from 'react-router-dom';
import { Play, FileText, BarChart3 } from 'lucide-react';

const navigation = [
  { name: 'Task Simulator', href: '/', icon: Play },
  { name: 'Routing Logs', href: '/logs', icon: FileText },
  { name: 'Insights', href: '/insights', icon: BarChart3 },
];

export const MainNav = () => {
  return (
    <div className="bg-gray-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-8">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) =>
                  `flex items-center space-x-2 px-3 py-4 text-sm font-medium border-b-2 transition-colors ${
                    isActive
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </div>
      </div>
    </div>
  );
};