import React from 'react';
import { Provider } from 'react-redux';
import store from './redux/store';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

export default function App() {
  return (
    <Provider store={store}>
      <div style={styles.container}>
        <h2 style={styles.heading}>📋 Task Management Dashboard</h2>
        <TaskForm />
        <TaskList />
      </div>
    </Provider>
  );
}

const styles = {
  container: { maxWidth: '600px', margin: '40px auto', padding: '24px', fontFamily: 'sans-serif', background: '#fff', borderRadius: '8px', boxShadow: '0 2px 12px rgba(0,0,0,0.1)' },
  heading: { marginBottom: '20px', color: '#333' },
};
