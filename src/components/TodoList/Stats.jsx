import React from 'react';
import './Stats.css';

const Stats = ({ todos }) => {
  const total = todos.length;
  const completed = todos.filter(t => t.completed).length;
  const active = total - completed;

  return (
    <div className="stats">
      <div className="stat">
        <span className="number">{total}</span>
        <span>tasks total</span>
      </div>
      <div className="stat">
        <span className="number active">{active}</span>
        <span>active</span>
      </div>
      <div className="stat">
        <span className="number completed">{completed}</span>
        <span>completed</span>
      </div>
    </div>
  );
};

export default Stats;
