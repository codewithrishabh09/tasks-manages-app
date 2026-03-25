import { useState } from 'react';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import './App.css';

function App() {
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');

  return (
    <div className="app">
      <div className="container">
        <Header />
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
      </div>
    </div>
  );
}

export default App;
