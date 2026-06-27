// main.js — Entry point. Mounts the app.
import './index.css';
import { renderApp } from './ui/main.js';

const app = document.getElementById('app');
if (app) renderApp(app);
