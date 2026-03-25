import React from 'react';
import { useTasks } from '../context/TaskContext';
import { format } from 'date-fns';
import { Trash2, CheckCircle2, Circle } from 'lucide-react';
import './TaskItem.css';

export default function TaskItem({ task }) {
    const { toggleComplete, deleteTask } = useTasks();

    return (
        <div className={`task-item glass-panel ${task.isCompleted ? 'completed' : ''}`}>
            <button
                className="btn-icon status-btn"
                onClick={() => toggleComplete(task.id)}
                aria-label="Toggle Complete"
            >
                {task.isCompleted ? (
                    <CheckCircle2 size={24} className="text-success" />
                ) : (
                    <Circle size={24} className="text-muted" />
                )}
            </button>

            <div className="task-content">
                <h3 className="task-title">{task.title}</h3>
                {task.description && (
                    <p className="task-desc">{task.description}</p>
                )}
                <div className="task-meta">
                    <span className={`priority-badge priority-${task.priority}`}>
                        {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                    </span>
                    <span className="task-date">
                        {format(new Date(task.date), 'MMM d, yyyy - h:mm a')}
                    </span>
                </div>
            </div>

            <button
                className="btn-icon delete-btn"
                onClick={() => deleteTask(task.id)}
                aria-label="Delete Task"
            >
                <Trash2 size={20} />
            </button>
        </div>
    );
}
