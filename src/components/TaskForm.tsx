'use client';

import React, { useEffect, useState } from 'react';
import { Task } from '@/types/task';

interface TaskFormProps {
  onSubmit: (task: Task) => void;
  task?: Task;
}

const TaskForm: React.FC<TaskFormProps> = ({ onSubmit, task }) => {
  const [form, setForm] = useState<Task>({
    title: '',
    description: '',
    status: 'chưa làm',
  });

  useEffect(() => {
    if (task) setForm(task);
  }, [task]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.description) {
      alert('Vui lòng nhập đầy đủ thông tin!');
      return;
    }
    onSubmit(form);
    setForm({ title: '', description: '', status: 'chưa làm' });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mb-8">
      <input
        type="text"
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Tiêu đề task"
        className="border p-2 w-full"
        required
      />
      <input
        type="text"
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Mô tả task"
        className="border p-2 w-full"
        required
      />
      <select
        name="status"
        value={form.status}
        onChange={handleChange}
        className="border p-2 w-full bg-white text-black"
      >
        <option value="Chưa làm">Chưa làm</option>
        <option value="Đang làm">Đang làm</option>
        <option value="Hoàn thành">Hoàn thành</option>
        <option value="Đã hủy">Đã hủy</option>
      </select>
      <button type="submit" className="bg-blue-500 text-white p-2 rounded w-full">
        {task ? 'Cập nhật Task' : 'Thêm Task'}
      </button>
    </form>
  );
};

export default TaskForm;
