'use client';

import { useRouter, useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Task } from '@/types/task';
import TaskForm from '@/components/TaskForm';

export default function EditTaskPage() {
  const router = useRouter();
  const { index } = useParams();
  const taskIndex = Number(index);

  const [task, setTask] = useState<Task | null>(null);

  useEffect(() => {
    const existingTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    setTask(existingTasks[taskIndex]);
  }, [taskIndex]);

  const handleEditTask = (updatedTask: Task) => {
    const existingTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    existingTasks[taskIndex] = updatedTask;
    localStorage.setItem('tasks', JSON.stringify(existingTasks));
    router.push('/');
  };

  if (!task) return <p>Đang tải task...</p>;

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-4">Sửa công việc</h1>
      <TaskForm onSubmit={handleEditTask} task={task} />
    </main>
  );
}
