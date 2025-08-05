'use client';

import { Task, sampleTasks } from '@/types/task';
import { useState, useMemo } from 'react';
import TaskList from './TaskList';
import SearchBar from './SearchBar';
import Pagination from './Pagination';

interface TaskContainerProps {
  tasks: Task[];
  onEdit: (index: number) => void;
  onDelete: (index: number) => void;
}

const TaskContainer: React.FC<TaskContainerProps> = ({ tasks, onEdit, onDelete }) => {
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const tasksPerPage = 5;

  const tasksToRender = tasks.length > 0 ? tasks : sampleTasks;

  const filteredTasks = useMemo(() => {
    return tasksToRender.filter((task) =>
      task.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [tasksToRender, search]);

  const totalPages = Math.ceil(filteredTasks.length / tasksPerPage);

  const paginatedTasks = useMemo(() => {
    const start = (currentPage - 1) * tasksPerPage;
    return filteredTasks.slice(start, start + tasksPerPage);
  }, [filteredTasks, currentPage]);

  const handlePrev = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  const handleNext = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages));

  return (
    <div className="space-y-4">
      <SearchBar value={search} onChange={(val) => {
        setSearch(val);
        setCurrentPage(1);
      }} />

      <TaskList
        tasks={paginatedTasks}
        onEdit={(index) => {
          const globalIndex = tasksToRender.findIndex(
            (t) => t === filteredTasks[(currentPage - 1) * tasksPerPage + index]
          );
          onEdit(globalIndex);
        }}
        onDelete={(index) => {
          const globalIndex = tasksToRender.findIndex(
            (t) => t === filteredTasks[(currentPage - 1) * tasksPerPage + index]
          );
          onDelete(globalIndex);
        }}
      />

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </div>
  );
};

export default TaskContainer;
