import { useEffect, useState } from 'react';
// useApi(fn, deps): loads data; pass deps (for example [tick]) to load again.
export function useApi(fn, deps = []) {
  const [s, set] = useState({ data: null, loading: true, error: '' });
  useEffect(() => {
    let live = true;
    fn().then((data) => live && set({ data, loading: false, error: '' }))
        .catch((e) => live && set({ data: null, loading: false, error: e.message }));
    return () => { live = false; };
  }, deps); // eslint-disable-line
  return s;
}
