import React from 'react';

function TaskList({ tasks, deleteTask, toggleTask, updateTask, hideTask }) {
  
  const handleEdit = (task) => {
    const newTitle = prompt("Редактировать задачу:", task.title);
    if (newTitle !== null && newTitle.trim() !== "") {
      updateTask(task.id, newTitle.trim());
    }
  };

  return (
    <div className="task-list">
      {tasks.map(task => (
        <div key={task.id} className="task-item">
          
          <div className="task-content" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <input 
              type="checkbox" 
              checked={task.completed} 
              onChange={() => toggleTask(task.id)} 
            />
            <span 
              className={task.completed ? "completed" : ""}
              onClick={() => toggleTask(task.id)}
              style={{ cursor: 'pointer' }}
            >
              {task.title}
            </span>
          </div>

          <div className="task-actions" style={{ display: 'flex', gap: '8px' }}>
            <button 
              onClick={() => handleEdit(task)} 
              className="edit-btn"
            >
              Изменить
            </button>
            
            <button 
              onClick={() => deleteTask(task.id)} 
              className="delete-btn"
            >
              Удалить
            </button>
            
            {hideTask && (
              <button 
                onClick={() => hideTask(task.id)} 
                className="hide-btn"
              >
                Скрыть
              </button>
            )}
          </div>
          
        </div>
      ))}
    </div>
  );
}

export default TaskList;