import { useState } from 'react';
import './App.css';
import { useFetchCep } from './hooks/useFetchCep';

function App() {
  const [inputCep, setInputCep] = useState('');
  const { data, error, loading, fetchCep } = useFetchCep();

  const handleSearch = (e) => {
    e.preventDefault();
    fetchCep(inputCep);
  };

  return (
    <div className="container">
      <h1>Busca de Endereço</h1>
      <form onSubmit={handleSearch} className="search-box">
        <input 
          type="text" 
          placeholder="Digite o CEP (ex: 01001000)" 
          value={inputCep}
          onChange={(e) => setInputCep(e.target.value)}
        />
        <button type="submit">Consultar</button>
      </form>

      {loading && <p>Carregando...</p>}
      {error && <p className="error">{error}</p>}

      {data && (
        <div className="result-card">
          <p><strong>Rua:</strong> {data.logradouro}</p>
          <p><strong>Bairro:</strong> {data.bairro}</p>
          <p><strong>Cidade:</strong> {data.cidade} - {data.uf}</p>
        </div>
      )}
    </div>
  );
}

export default App;
