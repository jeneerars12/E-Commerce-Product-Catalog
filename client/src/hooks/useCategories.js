import { useEffect, useState } from 'react';
import { getCategories } from '../api/client';

export default function useCategories() {
  const [categories, setCategories] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    getCategories({ limit: 100 })
      .then((res) => {
        setCategories(res.data.categories);
        setStatus('success');
      })
      .catch(() => setStatus('error'));
  }, []);

  return { categories, status };
}
