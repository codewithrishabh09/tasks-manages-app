import { useState } from 'react';
import TaskForm from '../components/TaskForm';
import FilterBar from '../components/FilterBar';
import TaskList from '../components/TaskList';

const Dashboard = () => {
    const [filterStatus, setFilterStatus] = useState('all');
    const [filterPriority, setFilterPriority] = useState('all');

    return (
        <main>
            <TaskForm />
            <FilterBar
                filterStatus={filterStatus}
                setFilterStatus={setFilterStatus}
                filterPriority={filterPriority}
                setFilterPriority={setFilterPriority}
            />
            <TaskList
                filterStatus={filterStatus}
                filterPriority={filterPriority}
            />
        </main>
    );
};

export default Dashboard;
