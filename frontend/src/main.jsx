import React from 'react';
import ReactDOM from 'react-dom/client';
import { AUTHOR_SIGNATURE } from '@ramon-lapunta/shared';
import './styles/base.css';
import './styles/components.css';
import App from './App.jsx';

console.log(
  `%c🏛️ Sistema Desarrollado por ${AUTHOR_SIGNATURE} | GitHub: ROMA147258`,
  'color: #0D5E8C; font-weight: bold; font-size: 12px;'
);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
