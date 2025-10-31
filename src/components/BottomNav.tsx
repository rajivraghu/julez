import React from 'react';
import { NavLink } from 'react-router-dom';

const NavItem: React.FC<{ to: string; icon: string; label: string }> = ({ to, icon, label }) => {
  const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `flex flex-col items-center gap-1 rounded-lg px-4 py-2 transition-colors ${
      isActive
        ? 'text-primary'
        : 'text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary'
    }`;
  const spanClasses = ({ isActive }: { isActive: boolean }) => `text-xs ${isActive ? 'font-bold' : 'font-medium'}`;

  return (
    <NavLink to={to} className={navLinkClasses}>
      {({ isActive }) => (
        <>
          <span className="material-symbols-outlined">{icon}</span>
          <span className={spanClasses({ isActive })}>{label}</span>
        </>
      )}
    </NavLink>
  );
};

const BottomNav: React.FC = () => {
  return (
    <nav className="fixed bottom-0 z-20 w-full max-w-lg border-t border-slate-200 bg-white/80 p-2 backdrop-blur-sm dark:border-slate-700/50 dark:bg-background-dark/80">
      <div className="flex justify-around">
        <NavItem to="/" icon="dashboard" label="Dashboard" />
        <NavItem to="/tasks" icon="task_alt" label="Tasks" />
        <NavItem to="/calendar" icon="calendar_month" label="Calendar" />
        <NavItem to="/projects" icon="folder" label="Projects" />
      </div>
    </nav>
  );
};

export default BottomNav;