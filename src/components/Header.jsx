import { useTheme } from '../context/ThemeContext';
import { Moon, Sun, ListTodo } from 'lucide-react';
import './Header.css';

export default function Header() {
    const { theme, toggleTheme } = useTheme();

    return (
        <header className="header-container glass-panel">
            <div className="header-brand">
                <div className="logo-icon">
                    <ListTodo size={28} color="white" />
                </div>
                <h1 className="text-gradient">Task Master</h1>
            </div>
            <button
                className="btn btn-icon theme-toggle"
                onClick={toggleTheme}
                aria-label="Toggle Theme"
            >
                {theme === 'light' ? <Moon size={24} /> : <Sun size={24} />}
            </button>
        </header>
    );
}
