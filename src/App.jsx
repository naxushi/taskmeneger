import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Stats from './pages/Stats'
import HiddenPage from './pages/HiddenPage'

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    const parsed = saved ? JSON.parse(saved) : [];
    return parsed.map(t => ({ ...t, isHidden: t.isHidden || false }));
  });

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  function addTask(title, priority) {
    const newTask = {
      id: Date.now(),
      title: title,
      priority: priority,
      completed: false,
      isHidden: false
    };
    setTasks([...tasks, newTask]);
  }

  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id));
  }

  function toggleTask(id) {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    ));
  }

  function updateTask(id, newTitle) {
    setTasks(tasks.map(task =>
      task.id === id ? {...task, title: newTitle} : task
    ));
  }

  function hideTask(id) {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, isHidden: true } : task
    ));
  }

  function unhideTask(id) {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, isHidden: false } : task
    ));
  }

  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path='/'
          element={
            <Home
              tasks={tasks}
              addTask={addTask}
              deleteTask={deleteTask}
              toggleTask={toggleTask}
              updateTask={updateTask}
              hideTask={hideTask}
            />
          } 
        />
        <Route
          path='/stats'
          element={<Stats tasks={tasks} />}
        />
        <Route
          path='/hidden'
          element={<HiddenPage tasks={tasks} unhideTask={unhideTask} />}
        />
      </Routes>
    </>
  )
}

export default App;