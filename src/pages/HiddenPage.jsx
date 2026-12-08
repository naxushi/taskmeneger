import React from 'react';

function HiddenPage({ tasks, unhideTask }) {
  const hiddenTasks = tasks.filter(task => task.isHidden);

  return (
    <main className="container">
      <h1>Скрытые задачи</h1>
      {hiddenTasks.length === 0 ? (
        <p className="empty-message">У вас нет скрытых задач. Отличная работа!</p>
      ) : (
        <div className="task-list">
          {hiddenTasks.map(task => (
            <div key={task.id} className="task-item hidden-item">
              <div>
                <span className={task.completed ? "completed" : ""}>
                  {task.title}
                </span>
                <span className="priority-badge">Приоритет: {task.priority}</span>
              </div>
              <button 
                onClick={() => unhideTask(task.id)}
                className="unhide-btn"
              >
                Вернуть
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default HiddenPage;