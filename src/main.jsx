import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux'; // Add this
import { store } from './store';        // Add this
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}> {/* Wrap the App here */}
      <App />
    </Provider>
  </React.StrictMode>
);