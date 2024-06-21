import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { Provider } from "react-redux";
import rootReducer from "./redux/reducers/rootReducer.ts";
import { createStore } from "redux";
import DeploymentEnv from './components/DeploymentEnv.tsx';

const store = createStore(rootReducer);

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <Provider store={store}>
            <DeploymentEnv />
            <App />
        </Provider>
    </React.StrictMode>,
)
