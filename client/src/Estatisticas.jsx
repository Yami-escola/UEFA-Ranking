import { useState, useEffect } from 'react';

export default function Estatisticas({ equipas }) {
  const [stats, setStats] = useState(null);
  const [erro, setErro] = useState('');

  // Volta a pedir os números sempre que a lista muda
  useEffect(() => {
    fetch('http://localhost:3000/api/equipas/estatisticas')
      .then((res) => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then((data) => {
        setStats(data);
        setErro('');
      })
      .catch(() => setErro('Não foi possível carregar as estatísticas.'));
  }, [equipas]);

  if (erro) return <p style={{ color: 'red' }}>{erro}</p>;
  if (!stats) return <p>A carregar estatísticas...</p>;

  return (
    <div>
      <h3>Estatísticas</h3>
      <p>Total de equipas: {stats.total}</p>
      <p>Média de títulos: {stats.mediaTitulos.toFixed(1)}</p>
      <ul>
        {Object.entries(stats.porPais).map(([pais, quantas]) => (
          <li key={pais}>{pais}: {quantas}</li>
        ))}
      </ul>
    </div>
  );
}