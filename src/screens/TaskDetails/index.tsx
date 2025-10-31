import React from 'react';
import { useParams } from 'react-router-dom';
import { mockTasks, mockUser } from '../../data/mockData';
import { Task, SubTask, Attachment, User } from '../../types';

const TaskDetailsScreen: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  // In a real app, you'd fetch the task by id. Here we'll find it in the mock data.
  const task = mockTasks.find(t => t.id === id);

  // Add more mock data for details screen
  const assignees: User[] = [
    mockUser,
    { name: 'Jane Doe', avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2TXwxrh2E9bA6sHmRkDJKmAaJgXav3Kki2oA1ItW8C-JWpafvBP3xQuy2cyHlFIpv7S91jEcBb6cVbTtNtoE1GycC7SMaT2WD5cL0fMDblD7vLZzZ_ejSpWqlMoA772bsIy8wy16hZrisO6WR3V10hAf3g5Hj7fhxTxtc2SzJTOm4ejLMOgvcCYznXtXsR8Jk2oUqjE1pDAh3U2wsH__MY6LEzE1vGESMYsnsGkgFhA35wvUt1hF_r90yd71HbA9mjx6BXdNmjF0' },
    { name: 'John Smith', avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHPsSULwbNXMbNUK4X29D8diZlEwFOgx7t5aZ8IXM3L3Fyon3En_GLvQaa8cP1hZMSqcCKD-gs2lbFA-RJPi84A2oZow-ZKiGK_r46EQ80If7rfBy4aCGEITqhvkh_FXWBWtphCThdnTFdhR3mN1ZfMjNfFFT-2NPm38Fz3ZRxL7mI7lTjOR7JOidML-ugZanKAnP7bySXePVsL-gN0lrSCW8zRCa43Cc1YkNbsaDpnnPYqIxVgHZylM6sgfDMOv_iqMYvghyJRNw' },
  ];

  const subTasks: SubTask[] = [
    { id: 'sub1', title: 'Create sign-up screen wireframe', isCompleted: true },
    { id: 'sub2', title: 'Design feature tour modals', isCompleted: true },
    { id: 'sub3', title: 'Prototype the entire flow in Figma', isCompleted: false },
  ];

  const attachments: Attachment[] = [
    { id: 'att1', fileName: 'brand-guidelines.pdf', fileSize: '2.3 MB', type: 'document' },
    { id: 'att2', fileName: 'user-flow.fig', fileSize: '12.1 MB', type: 'image' },
  ];


  if (!task) {
    return <div>Task not found</div>;
  }

  return (
    <div className="relative mx-auto flex h-auto min-h-screen w-full max-w-lg flex-col group/design-root overflow-x-hidden bg-background-light dark:bg-background-dark font-display">
      {/* Top App Bar */}
      <header className="sticky top-0 z-10 flex items-center justify-between bg-background-light/80 px-4 py-3 backdrop-blur-sm dark:bg-background-dark/80">
        <button className="flex size-10 items-center justify-center rounded-full text-text-primary-light dark:text-text-primary-dark">
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </button>
        <h1 className="flex-1 truncate text-center text-lg font-bold text-text-primary-light dark:text-text-primary-dark">{task.title}</h1>
        <button className="flex size-10 items-center justify-center rounded-full text-text-primary-light dark:text-text-primary-dark">
          <span className="material-symbols-outlined text-2xl">more_vert</span>
        </button>
      </header>

      <main className="flex-1 px-4 py-2">
        {/* Status Chips */}
        <div className="flex gap-3 py-3 overflow-x-auto">
          <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-surface-light px-3 shadow-sm dark:bg-surface-dark">
            <p className="text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">To Do</p>
          </button>
          <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-primary/20 px-3">
            <p className="text-sm font-medium text-primary">In Progress</p>
            <span className="material-symbols-outlined text-lg text-primary">arrow_drop_down</span>
          </button>
          <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-surface-light px-3 shadow-sm dark:bg-surface-dark">
            <p className="text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">Done</p>
          </button>
        </div>

        {/* Core Details Section */}
        <div className="mt-4 rounded-xl bg-surface-light p-4 shadow-sm dark:bg-surface-dark">
          <div className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-5">
            <div className="flex items-center justify-center">
              <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark">calendar_today</span>
            </div>
            <div>
              <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">Due Date</p>
              <p className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark">{new Date(task.dueDate).toLocaleDateString()}</p>
            </div>
            <div className="flex items-center justify-center">
              <span className={`material-symbols-outlined ${task.priority === 'High' ? 'text-danger' : task.priority === 'Medium' ? 'text-warning' : 'text-success'}`}>flag</span>
            </div>
            <div>
              <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">Priority</p>
              <p className={`text-sm font-medium ${task.priority === 'High' ? 'text-danger' : task.priority === 'Medium' ? 'text-warning' : 'text-success'}`}>{task.priority}</p>
            </div>
            <div className="flex items-center justify-center">
              <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark">folder_open</span>
            </div>
            <div>
              <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">Project</p>
              <p className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark">{task.project || 'None'}</p>
            </div>
          </div>
        </div>

        {/* Assignees Section */}
        <div className="mt-6">
          <h3 className="text-lg font-bold leading-tight tracking-[-0.015em] text-text-primary-light dark:text-text-primary-dark">Assignees</h3>
          <div className="flex items-center justify-start py-3">
            <div className="flex -space-x-3">
              {assignees.map(user => (
                <div key={user.name} className="size-11 rounded-full border-2 border-background-light bg-cover bg-center dark:border-background-dark" style={{ backgroundImage: `url("${user.avatarUrl}")` }}></div>
              ))}
            </div>
            <button className="ml-2 flex size-11 items-center justify-center rounded-full border-2 border-dashed border-text-secondary-light bg-surface-light dark:border-text-secondary-dark dark:bg-surface-dark">
              <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark">add</span>
            </button>
          </div>
        </div>

        {/* Description Section */}
        <div className="mt-4">
          <h3 className="text-lg font-bold leading-tight tracking-[-0.015em] text-text-primary-light dark:text-text-primary-dark">Description</h3>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary-light dark:text-text-secondary-dark">
            {task.description || 'Finalize the high-fidelity mockups for the new user onboarding flow. This includes the sign-up screen, profile creation, and the initial feature tour. Ensure all designs are aligned with the new brand guidelines.'}
          </p>
        </div>

        {/* Sub-tasks Section */}
        <div className="mt-6">
          <h3 className="text-lg font-bold leading-tight tracking-[-0.015em] text-text-primary-light dark:text-text-primary-dark">Checklist</h3>
          <div className="mt-3 space-y-3">
            {subTasks.map(sub => (
              <div key={sub.id} className="flex items-start gap-3">
                <input defaultChecked={sub.isCompleted} className="mt-1 size-5 rounded border-gray-300 text-primary focus:ring-primary dark:border-gray-600 dark:bg-surface-dark dark:ring-offset-background-dark" id={sub.id} type="checkbox"/>
                <label className={`flex-1 text-sm text-text-primary-light ${sub.isCompleted ? 'line-through' : ''} dark:text-text-primary-dark`} htmlFor={sub.id}>{sub.title}</label>
              </div>
            ))}
          </div>
        </div>

        {/* Attachments Section */}
        <div className="mt-6">
          <h3 className="text-lg font-bold leading-tight tracking-[-0.015em] text-text-primary-light dark:text-text-primary-dark">Attachments</h3>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {attachments.map(att => (
              <div key={att.id} className="flex items-center gap-3 rounded-lg bg-surface-light p-3 shadow-sm dark:bg-surface-dark">
                <div className={`flex size-10 flex-shrink-0 items-center justify-center rounded-lg ${att.type === 'image' ? 'bg-primary/20' : 'bg-warning/20'}`}>
                  <span className={`material-symbols-outlined ${att.type === 'image' ? 'text-primary' : 'text-warning'}`}>{att.type === 'image' ? 'image' : 'description'}</span>
                </div>
                <div className="truncate">
                  <p className="truncate text-sm font-medium text-text-primary-light dark:text-text-primary-dark">{att.fileName}</p>
                  <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">{att.fileSize}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Bottom Comment Bar */}
      <footer className="sticky bottom-0 bg-background-light p-4 dark:bg-background-dark mt-6">
        <div className="relative">
          <input className="w-full rounded-full border-gray-300 bg-surface-light py-3 pl-12 pr-5 text-sm text-text-primary-light shadow-sm focus:border-primary focus:ring-primary dark:border-surface-dark dark:bg-surface-dark dark:text-text-primary-dark dark:placeholder-text-secondary-dark" placeholder="Add a comment..." type="text"/>
          <div className="absolute inset-y-0 left-0 flex items-center pl-4">
            <span className="material-symbols-outlined text-text-secondary-light dark:text-text-secondary-dark">add_circle</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TaskDetailsScreen;