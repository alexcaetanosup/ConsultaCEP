import { useState } from 'react';

export const useFetchCep = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const translateFields = (info) => ({
    logradouro: info.logradouro,
    bairro: info.bairro,
    cidade: info.localidade,
    uf: info.uf
  });

  const fetchCep = async (cep) => {
    const cleanCep = cep.replace(/\D/g, ''); // Remove caracteres não numéricos
    if (cleanCep.length !== 8) {
      setError("CEP inválido. Digite 8 números.");
        return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
      const result = await response.json();

      if (result.erro) {
        setError("CEP não encontrado.");
        setData(null);
      } else {
        setData(translateFields(result));
      }
    } catch (err) {
      setError("Erro ao conectar com o serviço.");
    } finally {
      setLoading(false);
    }
  };

  return { data, error, loading, fetchCep };
};