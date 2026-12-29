import { render } from 'preact';
import './app/styles/fonts.css';
import './app/styles/tokens.css';
import './app/styles/base.css';
import './app/styles/app.css';
import { App } from './app/App';
import { bootEngine } from './engine/boot';

const canvas = document.getElementById('gl') as HTMLCanvasElement;
const overlay = document.getElementById('overlay') as HTMLElement;

bootEngine(canvas, overlay);
render(<App />, document.getElementById('app')!);
