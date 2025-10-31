import { Route, Routes } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import DashboardScreen from './screens/Dashboard';
import MyTasksScreen from './screens/MyTasks';
import AddNewTaskScreen from './screens/AddNewTask';
import TaskDetailsScreen from './screens/TaskDetails';
import CalendarScreen from './screens/Calendar';
import ProjectsScreen from './screens/Projects';

function App() {
  return (
    <div className="relative mx-auto flex h-auto min-h-screen w-full max-w-lg flex-col group/design-root overflow-x-hidden pb-24 bg-background-light dark:bg-background-dark font-display">
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<DashboardScreen />} />
          <Route path="/tasks" element={<MyTasksScreen />} />
          <Route path="/add" element={<AddNewTaskScreen />} />
          <Route path="/task/:id" element={<TaskDetailsScreen />} />
          <Route path="/calendar" element={<CalendarScreen />} />
          <Route path="/projects" element={<ProjectsScreen />} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  )
}

export default App