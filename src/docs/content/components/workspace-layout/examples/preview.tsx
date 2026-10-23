import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { WorkspaceExample } from './WorkspaceExample';
import '../../../../../styles/tokens.css';
import '../../../../../styles/global.css';
import './workspace-example.css';

createRoot(document.getElementById('root')!).render(<StrictMode><WorkspaceExample /></StrictMode>);
