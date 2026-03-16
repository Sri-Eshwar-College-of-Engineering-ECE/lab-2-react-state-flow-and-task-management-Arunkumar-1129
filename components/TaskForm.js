import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../redux/taskSlice';

export default function TaskForm() {
  const [title, setTitle] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    dispatch(addTask(title.trim()));
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Enter task title..."
        style={styles.input}
      />
      <button type="submit" style={styles.btn}>Add Task</button>
    </form>
  );
}

const styles = {
  form: { display: 'flex', gap: '8px', marginBottom: '20px' },
  input: { flex: 1, padding: '8px 12px', fontSize: '14px', borderRadius: '4px', border: '1px solid #ccc' },
  btn: { padding: '8px 16px', background: '#4CAF50', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' },
};
