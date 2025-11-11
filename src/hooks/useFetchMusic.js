import { useState, useEffect } from 'react';

const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Si la URL es nula (al inicio, antes de la primera búsqueda),
    // reseteamos los datos y no hacemos la llamada a la API.
    if (!url) {
      setData(null);
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        // Esta es la línea clave. Nos aseguramos de usar la 'url' que viene como parámetro.
        const response = await fetch(url);
        if (!response.ok) {
         const message = `An error has occurred: ${response.status} ${
            response.statusText || '(Not Found)'
          }`;
          throw new Error(message); 
        }
        // Leemos la respuesta como texto para evitar errores si el cuerpo está vacío.
        const text = await response.text();
        // Solo intentamos parsear si la respuesta no está vacía.
        const data = text ? JSON.parse(text) : null;
        setData(data);
      } catch (e) {
        setError(e);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]); // Este efecto se ejecuta cada vez que la URL cambia

  return { data, loading, error };
};

export default useFetch;