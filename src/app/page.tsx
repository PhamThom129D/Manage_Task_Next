'use client';

import TaskContainer from "@/components/TaskContainer";
import { Task } from "@/types/task";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const router = useRouter();

  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    }
  }, []);

  const handleDelete = (index: number) => {
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
  };

  const handleEdit = (index: number) => {
    router.push(`/edit/${index}`);
  };

  return (
    <main className="p-8">
      <button
        onClick={() => router.push("/add")}
        className="bg-green-500 text-white px-4 py-2 rounded mb-4"
      >
        Thêm Task
      </button>
      <TaskContainer tasks={tasks} onEdit={handleEdit} onDelete={handleDelete} />
    </main>
  );
}