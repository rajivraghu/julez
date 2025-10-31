export type Priority = "Low" | "Medium" | "High";

export type TaskStatus = "To Do" | "In Progress" | "Done";

export interface User {
  name: string;
  avatarUrl: string;
}

export interface SubTask {
  id: string;
  title: string;
  isCompleted: boolean;
}

export interface Attachment {
  id: string;
  fileName: string;
  fileSize: string;
  type: "image" | "document";
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  dueDate: Date;
  priority: Priority;
  status: TaskStatus;
  project?: string;
  assignees?: User[];
  subTasks?: SubTask[];
  attachments?: Attachment[];
}