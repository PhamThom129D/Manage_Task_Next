'use client';

import { Task } from '@/types/task';

interface TaskCardProps extends Task {
  onEdit: () => void;
  onDelete: () => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ title, description, status, onEdit, onDelete }) => {
  return (
    <div className="p-4 border rounded shadow bg-white text-black mb-2">
      <h3 className="text-lg font-bold">{title}</h3>
      <p>{description}</p>
      <p className="text-sm mt-2">Trạng thái: <span className="bg-gray-200 px-2 py-1 rounded">{status}</span></p>
      <div className="mt-4 flex gap-2">
        <button onClick={onEdit} className="bg-yellow-400 text-white px-3 py-1 rounded">Sửa</button>
        <button onClick={onDelete} className="bg-red-500 text-white px-3 py-1 rounded">Xóa</button>
      </div>
    </div>
  );
};

export default TaskCard;
