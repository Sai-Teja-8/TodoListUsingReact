import React, { useState } from 'react';
import './TodoItem.css';

const TodoItem = ({ todo, onDelete, onToggle, onStartEdit, onSaveEdit }) => {
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    if (editText.trim()) {
      onSaveEdit(todo.id, editText.trim());
    }
  };

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''} ${todo.editing ? 'editing' : ''}`}>
      {todo.editing ? (
        <>
          <input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleSave}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSave();
              if (e.key === 'Escape') onSaveEdit(todo.id, todo.text);
            }}
            autoFocus
          />
          <div className="actions">
            <button onClick={handleSave}>💾</button>
            <button onClick={() => onSaveEdit(todo.id, todo.text)}>❌</button>
          </div>
        </>
      ) : (
        <>
          <div className="todo-content" onClick={() => onToggle(todo.id)}>
            <div className="checkbox">
              {todo.completed ? '✅' : '⬜'}
            </div>
            <span>{todo.text}</span>
          </div>
          <div className="actions">
            <button onClick={() => onStartEdit(todo.id)}>✏️</button>
            <button onClick={() => onDelete(todo.id)}>🗑️</button>
          </div>
        </>
      )}
    </li>
  );
};

export default TodoItem;
