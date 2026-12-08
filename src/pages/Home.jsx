import { useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from '../components/TaskList';

function Home({ tasks, addTask, deleteTask, toggleTask, updateTask, hideTask }) {
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');
    
    const filteredTasks = tasks.filter(task => {
        if (task.isHidden) return false;
        if (search && !task.title.toLowerCase().includes(search.toLowerCase())) return false;
        if (filter === 'active') return !task.completed;
        if (filter === 'completed') return task.completed;
        return true;
    });

    return (
        <main className="container">
            <h1>Мои задачи</h1>
            
            <TaskForm addTask={addTask} />
            
            <input 
                type="text" 
                placeholder="Поиск задач..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ marginBottom: '15px' }}
            />

            <div className="filters">
                <button 
                    onClick={() => setFilter('all')}
                    className={filter === 'all' ? 'active' : ''}
                >
                    Все
                </button>
                <button 
                    onClick={() => setFilter('active')}
                    className={filter === 'active' ? 'active' : ''}
                >
                    Активные
                </button>
                <button 
                    onClick={() => setFilter('completed')}
                    className={filter === 'completed' ? 'active' : ''}
                >
                    Выполненные
                </button>
            </div>
            
            <TaskList
                tasks={filteredTasks}
                deleteTask={deleteTask}
                toggleTask={toggleTask}
                updateTask={updateTask}
                hideTask={hideTask}
            />
        </main>
    )
}

export default Home;