import React, { useState } from 'react';
import { Priority } from '../../types';

const AddNewTaskScreen: React.FC = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('Medium');

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden antialiased bg-background-light dark:bg-background-dark font-display">
      <main className="flex flex-col flex-1">
        {/* Top App Bar */}
        <div className="flex items-center p-4 bg-background-light dark:bg-background-dark sticky top-0 z-10">
          <button className="text-slate-800 dark:text-white flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-500/10 transition-colors">
            <span className="material-symbols-outlined">close</span>
          </button>
          <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-10">New Task</h2>
        </div>

        <div className="flex flex-col px-4 pt-2 pb-6 space-y-6">
          {/* Task Title TextField */}
          <label className="flex flex-col">
            <p className="text-slate-800 dark:text-slate-100 text-base font-medium leading-normal pb-2">Task Title</p>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary border-slate-300 dark:border-slate-700 bg-slate-200/50 dark:bg-slate-800/50 focus:border-primary/50 h-14 placeholder:text-slate-400 dark:placeholder:text-slate-500 p-4 text-base font-normal leading-normal"
              placeholder="e.g., Finish design mockups"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>

          {/* Description TextField */}
          <label className="flex flex-col">
            <p className="text-slate-800 dark:text-slate-100 text-base font-medium leading-normal pb-2">Description</p>
            <textarea
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary border-slate-300 dark:border-slate-700 bg-slate-200/50 dark:bg-slate-800/50 focus:border-primary/50 min-h-36 placeholder:text-slate-400 dark:placeholder:text-slate-500 p-4 text-base font-normal leading-normal"
              placeholder="Add more details..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </label>

          {/* Due Date Section */}
          <div className="flex flex-col space-y-3">
            <p className="text-slate-800 dark:text-slate-100 text-base font-medium leading-normal">Due Date</p>
            <div className="flex items-center gap-4 bg-slate-200/50 dark:bg-slate-800/50 px-4 min-h-14 justify-between rounded-lg border border-slate-300 dark:border-slate-700">
              <div className="flex items-center gap-4">
                <div className="text-slate-600 dark:text-slate-300 flex items-center justify-center">
                  <span className="material-symbols-outlined">calendar_today</span>
                </div>
                <p className="text-slate-900 dark:text-white text-base font-normal leading-normal flex-1 truncate">Due Date</p>
              </div>
              <div className="shrink-0">
                <p className="text-primary text-base font-medium leading-normal">Select a date</p>
              </div>
            </div>
            <div className="flex gap-2 flex-wrap pt-1">
              <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-slate-200 dark:bg-slate-800 px-4 transition-colors hover:bg-slate-300 dark:hover:bg-slate-700">
                <p className="text-slate-800 dark:text-slate-100 text-sm font-medium leading-normal">Today</p>
              </button>
              <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-slate-200 dark:bg-slate-800 px-4 transition-colors hover:bg-slate-300 dark:hover:bg-slate-700">
                <p className="text-slate-800 dark:text-slate-100 text-sm font-medium leading-normal">Tomorrow</p>
              </button>
            </div>
          </div>

          {/* Priority Section */}
          <div className="flex flex-col space-y-3">
            <p className="text-slate-800 dark:text-slate-100 text-base font-medium leading-normal">Priority</p>
            <div className="grid grid-cols-3 gap-3">
              {(['Low', 'Medium', 'High'] as Priority[]).map((p) => (
                <button
                  key={p}
                  onClick={() => setPriority(p)}
                  className={`flex h-12 shrink-0 items-center justify-center gap-x-2 rounded-lg border-2 transition-all
                    ${p === 'Low' ? 'bg-green-500/20 text-green-700 dark:bg-green-500/10 dark:text-green-400' : ''}
                    ${p === 'Medium' ? 'bg-orange-500/20 text-orange-700 dark:bg-orange-500/10 dark:text-orange-400' : ''}
                    ${p === 'High' ? 'bg-red-500/20 text-red-700 dark:bg-red-500/10 dark:text-red-400' : ''}
                    ${priority === p ? 'ring-2 ring-primary border-transparent' : 'border-transparent hover:border-slate-400'}`}
                >
                  <p className="text-sm font-semibold leading-normal">{p}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer with Action Button */}
        <div className="mt-auto p-4 bg-background-light dark:bg-background-dark sticky bottom-0">
          <button className="flex w-full items-center justify-center rounded-xl bg-primary h-14 text-white text-base font-bold leading-normal transition-transform active:scale-[0.98]">Create Task</button>
        </div>
      </main>
    </div>
  );
};

export default AddNewTaskScreen;