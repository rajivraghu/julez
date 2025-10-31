import React from 'react';
import { useNavigate } from 'react-router-dom';
import { mockUser, mockTasks } from '../../data/mockData';

const DashboardScreen: React.FC = () => {
    const navigate = useNavigate();
    const inProgressCount = mockTasks.filter(t => t.status === 'In Progress').length;
    const overdueCount = mockTasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'Done').length;
    const completedCount = mockTasks.filter(t => t.status === 'Done').length;

    const upcomingTasks = mockTasks
        .filter(t => t.status !== 'Done' && new Date(t.dueDate) > new Date())
        .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
        .slice(0, 3);

    const formatDate = (date: Date) => {
        const diff = new Date(date).getTime() - new Date().getTime();
        const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
        return `Due in ${days} days`;
    };

    return (
        <div className="bg-background-light dark:bg-background-dark font-display">
            <div className="relative mx-auto flex h-auto min-h-screen w-full max-w-lg flex-col group/design-root overflow-x-hidden pb-24">
                {/* Top App Bar */}
                <header className="sticky top-0 z-20 flex items-center justify-between bg-background-light/80 p-4 pb-3 backdrop-blur-sm dark:bg-background-dark/80">
                    <div className="flex items-center gap-4">
                        <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" style={{ backgroundImage: `url("${mockUser.avatarUrl}")` }}></div>
                        <div>
                            <h2 className="text-slate-800 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">Good Morning, {mockUser.name}!</h2>
                            <p className="text-slate-500 dark:text-slate-400 text-sm">{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                        </div>
                    </div>
                    <div className="flex items-center justify-end gap-2">
                        <button
                            onClick={() => {
                                document.documentElement.classList.toggle('dark');
                            }}
                            className="flex h-12 w-12 cursor-pointer items-center justify-center overflow-hidden rounded-full text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-700">
                            <span className="material-symbols-outlined text-2xl">dark_mode</span>
                        </button>
                        <button className="flex h-12 w-12 cursor-pointer items-center justify-center overflow-hidden rounded-full text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-700">
                            <span className="material-symbols-outlined text-2xl">notifications</span>
                        </button>
                    </div>
                </header>

                <main className="flex flex-col gap-6 p-4">
                    {/* My Tasks Summary */}
                    <div className="flex flex-wrap gap-4">
                        <div className="flex min-w-[120px] flex-1 flex-col gap-2 rounded-xl bg-white p-4 shadow-sm dark:bg-slate-800/60">
                            <p className="text-slate-600 dark:text-slate-300 text-sm font-medium leading-normal">In Progress</p>
                            <p className="text-slate-800 dark:text-white tracking-light text-2xl font-bold leading-tight">{inProgressCount}</p>
                        </div>
                        <div className="flex min-w-[120px] flex-1 flex-col gap-2 rounded-xl bg-white p-4 shadow-sm dark:bg-slate-800/60">
                            <p className="text-slate-600 dark:text-slate-300 text-sm font-medium leading-normal">Overdue</p>
                            <p className="text-red-500 tracking-light text-2xl font-bold leading-tight">{overdueCount}</p>
                        </div>
                        <div className="flex min-w-[120px] flex-1 flex-col gap-2 rounded-xl bg-white p-4 shadow-sm dark:bg-slate-800/60">
                            <p className="text-slate-600 dark:text-slate-300 text-sm font-medium leading-normal">Completed</p>
                            <p className="text-green-500 tracking-light text-2xl font-bold leading-tight">{completedCount}</p>
                        </div>
                    </div>

                    {/* Weekly Progress Donut Chart */}
                    <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-slate-800/60">
                        <h3 className="text-slate-800 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] mb-4">Weekly Goal</h3>
                        <div className="relative flex h-48 w-48 items-center justify-center mx-auto">
                            <svg className="absolute inset-0" viewBox="0 0 36 36">
                                <path className="stroke-slate-200 dark:stroke-slate-700" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeWidth="3"></path>
                                <path className="stroke-primary" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeDasharray="75, 100" strokeLinecap="round" strokeWidth="3"></path>
                            </svg>
                            <div className="text-center">
                                <p className="text-primary text-4xl font-bold">75%</p>
                                <p className="text-slate-500 dark:text-slate-400 text-sm">3/4 tasks done</p>
                            </div>
                        </div>
                    </div>

                    {/* Upcoming Deadlines */}
                    <div className="flex flex-col gap-3">
                        <h3 className="text-slate-800 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] px-1">Upcoming Deadlines</h3>
                        <div className="flex flex-col gap-3">
                            {upcomingTasks.map(task => (
                                <div key={task.id} className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm dark:bg-slate-800/60">
                                    <div className={`size-2 shrink-0 rounded-full ${task.priority === 'High' ? 'bg-orange-400' : 'bg-green-500'}`}></div>
                                    <div className="flex-1">
                                        <p className="text-slate-800 dark:text-white font-medium">{task.title}</p>
                                        <p className="text-slate-500 dark:text-slate-400 text-sm">{formatDate(new Date(task.dueDate))}</p>
                                    </div>
                                    <span className="material-symbols-outlined text-slate-400">chevron_right</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Performance Bar Chart */}
                    <div className="flex min-w-72 flex-1 flex-col gap-2 rounded-xl border border-transparent bg-white p-6 shadow-sm dark:border-slate-700/50 dark:bg-slate-800/60">
                        <p className="text-slate-800 dark:text-white text-base font-medium leading-normal">Weekly Performance</p>
                        <p className="text-slate-800 dark:text-white tracking-light text-[32px] font-bold leading-tight truncate">25 Tasks</p>
                        <div className="flex gap-1">
                            <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal">Last 7 Days</p>
                            <p className="text-green-500 text-base font-medium leading-normal">+15%</p>
                        </div>
                        <div className="grid min-h-[160px] grid-flow-col gap-4 grid-rows-[1fr_auto] items-end justify-items-center px-2 pt-4">
                            <div className="w-full rounded-md bg-slate-200 dark:bg-slate-700" style={{ height: '60%' }}><div className="h-full w-full rounded-md bg-primary/20"></div></div>
                            <p className="text-slate-500 dark:text-slate-400 text-xs font-bold leading-normal tracking-[0.015em]">Mon</p>
                            <div className="w-full rounded-md bg-slate-200 dark:bg-slate-700" style={{ height: '80%' }}><div className="h-full w-full rounded-md bg-primary/20"></div></div>
                            <p className="text-slate-500 dark:text-slate-400 text-xs font-bold leading-normal tracking-[0.015em]">Tue</p>
                            <div className="w-full rounded-md bg-slate-200 dark:bg-slate-700" style={{ height: '50%' }}><div className="h-full w-full rounded-md bg-primary/20"></div></div>
                            <p className="text-slate-500 dark:text-slate-400 text-xs font-bold leading-normal tracking-[0.015em]">Wed</p>
                            <div className="w-full rounded-md bg-slate-200 dark:bg-slate-700" style={{ height: '100%' }}><div className="h-full w-full rounded-md bg-primary"></div></div>
                            <p className="text-slate-500 dark:text-slate-400 text-xs font-bold leading-normal tracking-[0.015em]">Thu</p>
                            <div className="w-full rounded-md bg-slate-200 dark:bg-slate-700" style={{ height: '90%' }}><div className="h-full w-full rounded-md bg-primary/20"></div></div>
                            <p className="text-slate-500 dark:text-slate-400 text-xs font-bold leading-normal tracking-[0.015em]">Fri</p>
                            <div className="w-full rounded-md bg-slate-200 dark:bg-slate-700" style={{ height: '80%' }}><div className="h-full w-full rounded-md bg-primary/20"></div></div>
                            <p className="text-slate-500 dark:text-slate-400 text-xs font-bold leading-normal tracking-[0.015em]">Sat</p>
                            <div className="w-full rounded-md bg-slate-200 dark:bg-slate-700" style={{ height: '90%' }}><div className="h-full w-full rounded-md bg-primary/20"></div></div>
                            <p className="text-slate-500 dark:text-slate-400 text-xs font-bold leading-normal tracking-[0.015em]">Sun</p>
                        </div>
                    </div>
                </main>

                {/* Floating Action Button */}
                <div className="fixed bottom-24 right-4 z-10 sm:right-[calc(50vw-19rem)]">
                    <button onClick={() => navigate('/add')} className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-transform active:scale-95">
                        <span className="material-symbols-outlined text-3xl">add</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DashboardScreen;