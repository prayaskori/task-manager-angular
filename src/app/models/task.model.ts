export interface Task {
  id?: number;
  title: string;
  description?: string;
  dueDate: string;       // ISO date string, e.g. "2026-07-10"
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
}
