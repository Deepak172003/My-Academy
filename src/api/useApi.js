import { useEffect, useState } from 'react';
export function useApi(fn) {
  const [s, set] = useState({ data: null, loading: true, error: '' });
  useEffect(() => {
    let live = true;
    fn().then((data) => live && set({ data, loading: false, error: '' }))
        .catch((e) => live && set({ data: null, loading: false, error: e.message }));
    return () => { live = false; };
  }, []); // eslint-disable-line
  return s;
}
