import React, { useState } from 'react';
import './Adding.css';

const Adding = ({ onAddTodo }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAddTodo(text.trim());
      setText('');
    }
  };

  return (
    <form className="adding-form" onSubmit={handleSubmit}>
      <div className="input-group">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done? ✨"
          maxLength={100}
        />
        <button type="submit">Add</button>
      </div>
    </form>
  );
};

export default Adding;
