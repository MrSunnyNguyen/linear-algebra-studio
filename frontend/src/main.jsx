import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { createModel } from './model.js';
import './styles.css';

const model = createModel();
function Root() {
    const [state, setState] = useState(model.get());
    useEffect(() => model.subscribe(setState), []);
    useEffect(() => {
        document.documentElement.lang = state.lang;
    }, [state.lang]);
    return <App state={state} model={model} />;
}
createRoot(document.getElementById('root')).render(<Root />);
