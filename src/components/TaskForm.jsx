import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { PlusCircle } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import './TaskForm.css';

export default function TaskForm() {
    const { addTask } = useTasks();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('low');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        addTask({
            id: uuidv4(),
            title: title.trim(),
            description: description.trim(),
            priority,
            isCompleted: false,
            date: new Date().toISOString(),
        });

        setTitle('');
        setDescription('');
        setPriority('low');
    };

    return (
        <form className="task-form glass-panel" onSubmit={handleSubmit}>
            <h2 className="form-title">Add New Task</h2>

            <div className="form-group">
                <input
                    type="text"
                    className="input"
                    placeholder="What needs to be done?"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />
            </div>

            <div className="form-group">
                <textarea
                    className="input textarea"
                    placeholder="Description (optional)"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows="2"
                />
            </div>

            <div className="form-row">
                <div className="form-group priority-group">
                    <label>Priority:</label>
                    <div className="priority-options">
                        <label className={`priority-radio high ${priority === 'high' ? 'selected' : ''}`}>
                            <input
                                type="radio"
                                name="priority"
                                value="high"
                                checked={priority === 'high'}
                                onChange={() => setPriority('high')}
                            />
                            High
                        </label>
                        <label className={`priority-radio medium ${priority === 'medium' ? 'selected' : ''}`}>
                            <input
                                type="radio"
                                name="priority"
                                value="medium"
                                checked={priority === 'medium'}
                                onChange={() => setPriority('medium')}
                            />
                            Medium
                        </label>
                        <label className={`priority-radio low ${priority === 'low' ? 'selected' : ''}`}>
                            <input
                                type="radio"
                                name="priority"
                                value="low"
                                checked={priority === 'low'}
                                onChange={() => setPriority('low')}
                            />
                            Low
                        </label>
                    </div>
                </div>

                <button type="submit" className="btn btn-primary submit-btn" disabled={!title.trim()}>
                    <PlusCircle size={20} className="mr-2" />
                    Add Task
                </button>
            </div>
        </form>
    );
}
