import { useEffect, useState } from 'react';

export default function App() {
  const [apiData, setApiData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:8000/')
      .then((res) => {
        if (!res.ok) throw new Error('Error al consultar FastAPI');
        return res.json();
      })
      .then((data) => setApiData(data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <main style={{ fontFamily: 'sans-serif', maxWidth: '640px', margin: '3rem auto', padding: '1.5rem' }}>
      <h1>Base Tecnica y Control de Versiones</h1>
      <p>Pantalla minima en React lista para el taller U3 - Semana 9.</p>
      <p><strong>Autora:</strong> Malena Coello</p>
      <hr />
      <h2>Estado del Backend (FastAPI)</h2>
      {apiData && <pre>{JSON.stringify(apiData, null, 2)}</pre>}
      {error && <p style={{ color: 'crimson' }}>Backend no conectado aun: {error}</p>}
    </main>
  );
}
