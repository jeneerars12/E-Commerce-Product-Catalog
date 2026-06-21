import { useEffect, useState } from 'react';
import { getProducts } from '../api/client';

/**
 * Fetches the product list for the given query params and exposes
 * loading/error state. Re-fetches whenever the params object changes.
 */
export default function useProducts(params) {
  const [data, setData] = useState({ products: [], pagination: null });
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setStatus('loading');

    getProducts(params)
      .then((res) => {
        if (!active) return;
        setData({ products: res.data.products, pagination: res.pagination });
        setStatus('success');
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message);
        setStatus('error');
      });

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(params)]);

  return { ...data, status, error };
}
