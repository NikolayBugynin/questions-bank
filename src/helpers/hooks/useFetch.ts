import { useEffect, useState } from 'react';

interface FetchFunction<P, T> {
  (params?: P, signal?: AbortSignal): Promise<T>;
}

interface UseFetchResult<T> {
  data: T | null | undefined;
  isLoading: boolean;
  error: Error | null;
}

export const useFetch = <T, P>(
  fetchFunction: FetchFunction<P, T>,
  params?: P,
): UseFetchResult<T> => {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const stringParams = params ? new URLSearchParams(params).toString() : '';

  useEffect(() => {
    const controller = new AbortController();

    let isActual = true;

    (async () => {
      try {
        setIsLoading(true);
        const result = await fetchFunction(params, controller.signal);
        if (isActual) setData(result);
      } catch (error) {
        if (isActual && (error as Error).name !== 'AbortError')
          setError(error as Error);
      } finally {
        if (isActual) setIsLoading(false);
      }
    })();

    return () => {
      isActual = false;
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchFunction, stringParams]);

  return { data, isLoading, error };
};
