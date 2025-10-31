import React from 'react';
import { useNavigate } from 'react-router-dom';
import { mockTasks } from '../../data/mockData';
import { Task } from '../../types';

const MyTasksScreen: React.FC = () => {
  const navigate = useNavigate();

  // Helper to format date
  const formatDate = (date: Date) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return `Today, ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    }
    if (date.toDateString() === yesterday.toDateString()) {
      return `Yesterday, ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    }
    if (date.toDateString() === tomorrow.toDateString()) {
      return `Tomorrow, ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    }
    return date.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
  };

  const overdueTasks = mockTasks.filter(task => new Date(task.dueDate) < new Date() && task.status !== 'Done');
  const todayTasks = mockTasks.filter(task => new Date(task.dueDate).toDateString() === new Date().toDateString() && task.status !== 'Done');
  const upcomingTasks = mockTasks.filter(task => new Date(task.dueDate) > new Date() && task.status !== 'Done');
  const completedTasks = mockTasks.filter(task => task.status === 'Done');


  const TaskListItem: React.FC<{ task: Task }> = ({ task }) => {
    const isCompleted = task.status === 'Done';
    const priorityColor =
      task.priority === 'High' ? 'bg-red-500' :
      task.priority === 'Medium' ? 'bg-orange-400' :
      'bg-sky-400';

    return (
        <div onClick={() => navigate(`/task/${task.id}`)} className="flex items-center gap-4 bg-white dark:bg-background-dark rounded-lg p-4 min-h-[72px] justify-between shadow-sm border border-gray-200 dark:border-gray-800 cursor-pointer">
            <div className="flex items-center gap-4">
                <div className="flex size-7 items-center justify-center">
                    <input
                      onClick={(e) => e.stopPropagation()}
                      type="checkbox"
                      checked={isCompleted}
                      className="h-5 w-5 rounded-full border-gray-400 dark:border-gray-600 border-2 bg-transparent text-primary checked:bg-primary checked:border-primary checked:bg-[image:--checkbox-tick-svg] focus:ring-0 focus:ring-offset-0 focus:outline-none"
                    />
                </div>
                <div className="flex flex-col justify-center">
                    <p className={`text-base font-medium leading-normal line-clamp-1 ${isCompleted ? 'text-gray-400 dark:text-gray-500 line-through' : 'text-gray-900 dark:text-white'}`}>
                      {task.title}
                    </p>
                    <p className={`text-sm font-normal leading-normal line-clamp-2 ${isCompleted ? 'text-gray-400 dark:text-gray-500 line-through' : 'text-gray-500 dark:text-gray-400'}`}>
                      {formatDate(new Date(task.dueDate))}
                    </p>
                </div>
            </div>
            <div className="shrink-0">
                <div className={`size-3 rounded-full ${priorityColor}`} />
            </div>
        </div>
    );
  };

  return (
    <div className="relative mx-auto flex h-auto min-h-screen w-full max-w-md flex-col overflow-x-hidden bg-background-light dark:bg-background-dark">
      {/* Top App Bar */}
      <div className="sticky top-0 z-10 flex flex-col bg-background-light dark:bg-background-dark pt-4">
        <div className="flex items-center p-4 pb-2 justify-between">
          <div className="flex size-12 shrink-0 items-center">
            <span className="material-symbols-outlined text-gray-500 dark:text-gray-400" style={{ fontSize: '28px' }}>menu</span>
          </div>
          <h2 className="text-gray-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">My Tasks</h2>
          <div className="flex w-12 items-center justify-end">
            <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 bg-transparent text-gray-500 dark:text-gray-400 gap-2 text-base font-bold leading-normal tracking-[0.015em] min-w-0 p-0">
              <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>search</span>
            </button>
          </div>
        </div>
        {/* Segmented Buttons */}
        <div className="flex px-4 py-3">
          <div className="flex h-10 flex-1 items-center justify-center rounded-lg bg-gray-200 dark:bg-gray-800 p-1">
            <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 has-[:checked]:bg-white has-[:checked]:dark:bg-gray-700 has-[:checked]:shadow-sm has-[:checked]:text-gray-900 has-[:checked]:dark:text-white text-gray-500 dark:text-gray-400 text-sm font-medium leading-normal transition-colors">
              <span className="truncate">By Date</span>
              <input defaultChecked className="invisible w-0" name="view-toggle" type="radio" value="By Date"/>
            </label>
            <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 has-[:checked]:bg-white has-[:checked]:dark:bg-gray-700 has-[:checked]:shadow-sm has-[:checked]:text-gray-900 has-[:checked]:dark:text-white text-gray-500 dark:text-gray-400 text-sm font-medium leading-normal transition-colors">
              <span className="truncate">By Priority</span>
              <input className="invisible w-0" name="view-toggle" type="radio" value="By Priority"/>
            </label>
          </div>
        </div>
      </div>

      {/* Main Task List */}
      <main className="flex-1 space-y-4 px-4 pb-24">
        {/* Overdue Section */}
        {overdueTasks.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-red-500 text-lg font-bold leading-tight tracking-[-0.015em] px-0 pb-1 pt-4">Overdue</h3>
            <div className="flex flex-col gap-2">
              {overdueTasks.map(task => <TaskListItem key={task.id} task={task} />)}
            </div>
          </div>
        )}

        {/* Today Section */}
        {todayTasks.length > 0 && (
            <div className="space-y-2">
                <h3 className="text-gray-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] px-0 pb-1 pt-4">Today</h3>
                <div className="flex flex-col gap-2">
                    {todayTasks.map(task => <TaskListItem key={task.id} task={task} />)}
                    {completedTasks.filter(task => new Date(task.dueDate).toDateString() === new Date().toDateString()).map(task => <TaskListItem key={task.id} task={task} />)}
                </div>
            </div>
        )}

        {/* Upcoming Section */}
        {upcomingTasks.length > 0 && (
            <div className="space-y-2">
                <h3 className="text-gray-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] px-0 pb-1 pt-4">Upcoming</h3>
                <div className="flex flex-col gap-2">
                    {upcomingTasks.map(task => <TaskListItem key={task.id} task={task} />)}
                </div>
            </div>
        )}
      </main>

      {/* Floating Action Button */}
      <div className="absolute bottom-24 right-6">
        <button className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-primary text-white shadow-lg transition-transform active:scale-95">
          <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>add</span>
        </button>
      </div>
    </div>
  );
};

export default MyTasksScreen;