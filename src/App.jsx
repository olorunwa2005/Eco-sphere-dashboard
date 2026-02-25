import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import './index.css';

function App() {
    return (
        <ThemeProvider>
            <Layout>
                <Dashboard />
            </Layout>
        </ThemeProvider>
    );
}

export default App;
