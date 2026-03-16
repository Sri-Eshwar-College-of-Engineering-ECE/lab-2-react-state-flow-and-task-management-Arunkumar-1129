import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleStatus, deleteTask } from '../redux/taskSlice';

export default function TaskList() {
  const tasks = useSelector(state => state.tasks);
  const dispatch = useDispatch();

  if (!tasks.length) return <p style={{ color: '#888' }}>No tasks yet. Add one above!</p>;

  return (
    <ul style={styles.list}>
      {tasks.map(task => (
        <li key={task.id} style={styles.item}>
          <span style={{ ...styles.title, textDecoration: task.status === 'completed' ? 'line-through' : 'none', color: task.status === 'completed' ? '#888' : '#222' }}>
            {task.title}
          </span>
          <div style={styles.actions}>
            <span style={{ ...styles.badge, background: task.status === 'completed' ? '#4CAF50' : '#FF9800' }}>
              {task.status}
            </span>
            <button onClick={() => dispatch(toggleStatus(task.id))} style={styles.toggleBtn}>
              {task.status === 'pending' ? 'Complete' : 'Undo'}
            </button>
            <button onClick={() => dispatch(deleteTask(task.id))} style={styles.deleteBtn}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}

const styles = {
  list: { listStyle: 'none', padding: 0, margin: 0 },
  item: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', marginBottom: '8px', background: '#f9f9f9', borderRadius: '6px', border: '1px solid #e0e0e0' },
  title: { fontSize: '15px', flex: 1 },
  actions: { display: 'flex', alignItems: 'center', gap: '8px' },
  badge: { padding: '2px 8px', borderRadius: '12px', color: '#fff', fontSize: '12px', fontWeight: 'bold' },
  toggleBtn: { padding: '4px 10px', background: '#2196F3', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' },
  deleteBtn: { padding: '4px 10px', background: '#f44336', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' },
};
