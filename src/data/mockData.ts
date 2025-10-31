import { Task, User } from '../types';

export const mockUser: User = {
  name: 'Alex',
  avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_mPcokzZd_xNob1GoyluZc_iimXC74YXo_eBZJ_Rb08a7FhUQnPXmak9D6TyReR-JkYIDd0YuOMlKP7_BOB9E3z_FOg0oATtT8CGxRGCJoLCsfHE5h6VMjR1pcjaX1-2hV6UTjtkdoTH3WxULNY8LAacqJqhcjmsSzhkArCW9_N1qRiePUjA4FvBhiJJvwLo8BZcF7kHmRbxNDYL_UVT6xlpW5_gFlUkbB20MqA_6X3EniYZqwZnf8EoHWBRTub4kyCKx-m6TC2g',
};

const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(today.getDate() + 1);
const yesterday = new Date(today);
yesterday.setDate(today.getDate() - 1);

export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Submit expense report',
    dueDate: yesterday,
    priority: 'High',
    status: 'In Progress',
    project: 'Onboarding Redesign',
  },
  {
    id: '2',
    title: 'Finalize project report',
    dueDate: today,
    priority: 'High',
    status: 'In Progress',
    project: 'Onboarding Redesign',
  },
  {
    id: '3',
    title: 'Schedule team meeting',
    dueDate: today,
    priority: 'Medium',
    status: 'Done',
    project: 'Onboarding Redesign',
  },
  {
    id: '4',
    title: 'Prepare presentation slides',
    dueDate: tomorrow,
    priority: 'Medium',
    status: 'To Do',
  },
  {
    id: '5',
    title: 'Book flight for conference',
    dueDate: new Date(today.setDate(today.getDate() + 3)),
    priority: 'Low',
    status: 'To Do',
  },
    {
    id: '6',
    title: 'Finalize Q3 Report',
    dueDate: new Date(new Date().setDate(new Date().getDate() + 2)),
    priority: 'High',
    status: 'In Progress',
  },
  {
    id: '7',
    title: 'Design Mockup Review',
    dueDate: new Date(new Date().setDate(new Date().getDate() + 3)),
    priority: 'High',
    status: 'In Progress',
  },
   {
    id: '8',
    title: 'Client Follow-up Call',
    dueDate: new Date(new Date().setDate(new Date().getDate() + 5)),
    priority: 'Low',
    status: 'To Do',
  },
];