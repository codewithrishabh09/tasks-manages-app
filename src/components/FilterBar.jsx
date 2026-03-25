import React from 'react';
import './FilterBar.css';
import { Filter } from 'lucide-react';

export default function FilterBar({ filterStatus, setFilterStatus, filterPriority, setFilterPriority }) {
    return (
        <div className="filter-bar glass-panel">
            <div className="filter-group">
                <div className="filter-tabs">
                    <button
                        className={`filter-tab ${filterStatus === 'all' ? 'active' : ''}`}
                        onClick={() => setFilterStatus('all')}
                    >
                        All
                    </button>
                    <button
                        className={`filter-tab ${filterStatus === 'pending' ? 'active' : ''}`}
                        onClick={() => setFilterStatus('pending')}
                    >
                        Pending
                    </button>
                    <button
                        className={`filter-tab ${filterStatus === 'completed' ? 'active' : ''}`}
                        onClick={() => setFilterStatus('completed')}
                    >
                        Completed
                    </button>
                </div>
            </div>

            <div className="filter-group priority-filter-group">
                <Filter size={18} className="filter-icon" />
                <select
                    className="priority-select input"
                    value={filterPriority}
                    onChange={(e) => setFilterPriority(e.target.value)}
                >
                    <option value="all">All Priorities</option>
                    <option value="high">High Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="low">Low Priority</option>
                </select>
            </div>
        </div>
    );
}
