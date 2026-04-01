import React, { useState, useEffect } from 'react';
import Adding from './Adding';
import TodoList from './TodoList';
import Stats from './Stats';
import './HomePage.css';

const HomePage = () => {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await fetch('http://localhost:3001/todos');
      const data = await response.json();
      setTodos(data);
    } catch (error) {
      console.error('Error fetching todos:', error);
    }
  };

  const addTodo = async (text) => {
    const newTodo = { id: Date.now(), text, completed: false, editing: false };
    await fetch('http://localhost:3001/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newTodo),
    });
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await fetch(`http://localhost:3001/todos/${id}`, { method: 'DELETE' });
    fetchTodos();
  };

  const toggleTodo = async (id) => {
    const todo = todos.find(t => t.id === id);
    await fetch(`http://localhost:3001/todos/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: !todo.completed }),
    });
    fetchTodos();
  };

  const startEdit = async (id) => {
    const updatedTodos = todos.map(todo =>
      todo.id === id ? { ...todo, editing: true } : todo
    );
    setTodos(updatedTodos);
  };

  const saveEdit = async (id, newText) => {
    await fetch(`http://localhost:3001/todos/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: newText, editing: false }),
    });
    fetchTodos();
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  return (
    <div className="homepage">
      <div className="container">
        <header>
          <h1>✨ My Todo List</h1>
          <p>Stay organized with beautiful design</p>
        </header>
        
        <Adding onAddTodo={addTodo} />
        
        <div className="filter-tabs">
          <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>
            All ({todos.length})
          </button>
          <button className={filter === 'active' ? 'active' : ''} onClick={() => setFilter('active')}>
            Active ({todos.filter(t => !t.completed).length})
          </button>
          <button className={filter === 'completed' ? 'active' : ''} onClick={() => setFilter('completed')}>
            Completed ({todos.filter(t => t.completed).length})
          </button>
        </div>

        <TodoList
          todos={filteredTodos}
          onDelete={deleteTodo}
          onToggle={toggleTodo}
          onStartEdit={startEdit}
          onSaveEdit={saveEdit}
        />
        
        <Stats todos={todos} />
      </div>
    </div>
  );
};

export default HomePage;
