import { useEffect, useRef, useState, useCallback } from 'react';
import type { AsyncState } from '../types/common';

/**
 * Runs `loader` on mount (and whenever `deps` changes), tracking
 * loading/error/data. Guards against setting state after unmount so
 * fast page switches don't produce React warnings.
 */
export function useAsync<T>(loader: () => Promise<T>, deps: unknown[] = []): AsyncState<T> & { reload: () => void } {
  const [state, setState] = useState<AsyncState<T>>({ data: null, loading: true, error: null });
  const mounted = useRef(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    setState((s) => ({ ...s, loading: true, error: null }));
    loader()
      .then((data) => {
        if (mounted.current) setState({ data, loading: false, error: null });
      })
      .catch((err: unknown) => {
        if (mounted.current) {
          setState({
            data: null,
            loading: false,
            error: err instanceof Error ? err.message : 'Something went wrong while loading this data.',
          });
        }
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick]);

  const reload = useCallback(() => setTick((t) => t + 1), []);

  return { ...state, reload };
}
