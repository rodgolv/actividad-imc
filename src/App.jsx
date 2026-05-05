import React from 'react';
import { createRoot } from 'react-dom/client';
import Calculadora from './Calculadora';

const App = () => {
    return (
        <div>
            <h1>Calculadora de IMC</h1>
            <p>Ingresa tu peso y altura para calcular tu Índice de Masa Corporal (IMC).</p>
            <Calculadora />
            {/* Aquí puedes agregar tu formulario y lógica para calcular el IMC */}
        </div>
    );
};

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App />);