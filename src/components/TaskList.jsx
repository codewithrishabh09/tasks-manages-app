import React, { useMemo } from 'react';
import { useTasks } from '../context/TaskContext';
import TaskItem from './TaskItem';
import { ClipboardList } from 'lucide-react';
import './TaskList.css';

export default function TaskList({ filterStatus, filterPriority }) {
    const { tasks } = useTasks();

    const filteredTasks = useMemo(() => {
        return tasks.filter((task) => {
            // Apply status filter
            if (filterStatus === 'completed' && !task.isCompleted) return false;
            if (filterStatus === 'pending' && task.isCompleted) return false;

            // Apply priority filter
            if (filterPriority !== 'all' && task.priority !== filterPriority) return false;

            return true;
        });
    }, [tasks, filterStatus, filterPriority]);

    if (tasks.length === 0) {
        return (
            <div className="empty-state glass-panel">
                <div className="empty-icon-container">
                    <ClipboardList size={48} className="empty-icon text-gradient" />
                </div>
                <h3>No tasks yet</h3>
                <p>Add a task above to get started!</p>
            </div>
        );
    }

    if (filteredTasks.length === 0) {
        return (
            <div className="empty-state glass-panel">
                <ClipboardList size={48} className="empty-icon text-muted" />
                <h3>No matching tasks</h3>
                <p>Try changing your filters to see results.</p>
            </div>
        );
    }

    return (
        <div className="task-list">
            {filteredTasks.map((task) => (
                <TaskItem key={task.id} task={task} />
            ))}
        </div>
    );
}
