'use client';

import { useRouter } from 'next/navigation';
import { Task } from '@/types/task';
import TaskForm from '@/components/TaskForm';

export default function AddTaskPage() {
  const router = useRouter();

  const handleAddTask = (task: Task) => {
    const existingTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    const updatedTasks = [...existingTasks, task];
    localStorage.setItem('tasks', JSON.stringify(updatedTasks));
    router.push('/'); // Quay về trang chủ
  };

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Thêm công việc mới</h1>
      <TaskForm onSubmit={handleAddTask} />
    </main>
  );
}
