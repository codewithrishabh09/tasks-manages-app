import { createContext, useContext, useReducer, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const TaskContext = createContext();

const initialState = {
    tasks: [],
};

function taskReducer(state, action) {
    switch (action.type) {
        case 'SET_TASKS':
            return { ...state, tasks: action.payload };
        case 'ADD_TASK':
            return { ...state, tasks: [action.payload, ...state.tasks] };
        case 'UPDATE_TASK':
            return {
                ...state,
                tasks: state.tasks.map((task) =>
                    task.id === action.payload.id ? action.payload : task
                ),
            };
        case 'DELETE_TASK':
            return {
                ...state,
                tasks: state.tasks.filter((task) => task.id !== action.payload),
            };
        case 'TOGGLE_COMPLETE':
            return {
                ...state,
                tasks: state.tasks.map((task) =>
                    task.id === action.payload
                        ? { ...task, isCompleted: !task.isCompleted }
                        : task
                ),
            };
        default:
            return state;
    }
}

export function TaskProvider({ children }) {
    const [storedTasks, setStoredTasks] = useLocalStorage('task-manager-data', []);
    const [state, dispatch] = useReducer(taskReducer, { tasks: storedTasks });

    useEffect(() => {
        setStoredTasks(state.tasks);
    }, [state.tasks, setStoredTasks]);

    const addTask = (task) => dispatch({ type: 'ADD_TASK', payload: task });
    const updateTask = (task) => dispatch({ type: 'UPDATE_TASK', payload: task });
    const deleteTask = (id) => dispatch({ type: 'DELETE_TASK', payload: id });
    const toggleComplete = (id) => dispatch({ type: 'TOGGLE_COMPLETE', payload: id });

    return (
        <TaskContext.Provider
            value={{
                tasks: state.tasks,
                addTask,
                updateTask,
                deleteTask,
                toggleComplete,
            }}
        >
            {children}
        </TaskContext.Provider>
    );
}

export function useTasks() {
    const context = useContext(TaskContext);
    if (context === undefined) {
        throw new Error('useTasks must be used within a TaskProvider');
    }
    return context;
}
