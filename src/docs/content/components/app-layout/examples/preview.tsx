import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HeaderExample } from './HeaderExample';
import '../../../../../styles/tokens.css';
import '../../../../../styles/global.css';
import './header-example.css';

createRoot(document.getElementById('root')!).render(<StrictMode><HeaderExample /></StrictMode>);
