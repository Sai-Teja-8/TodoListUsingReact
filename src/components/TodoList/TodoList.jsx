import React from 'react';
import TodoItem from './TodoItem';
import './TodoList.css';

const TodoList = ({ todos, onDelete, onToggle, onStartEdit, onSaveEdit }) => {
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🎉</div>
        <p>No todos yet! Add one above to get started.</p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onDelete}
          onToggle={onToggle}
          onStartEdit={onStartEdit}
          onSaveEdit={onSaveEdit}
        />
      ))}
    </ul>
  );
};

export default TodoList;
