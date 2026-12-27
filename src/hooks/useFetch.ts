import { useEffect, useState } from "react";

type UseFetchResult<T> = {
  data: T | null;
  loading: boolean;
  error: string | null;
};

type FetchState<T> = {
  url: string | null;
  data: T | null;
  error: string | null;
};

export function useFetch<T>(url: string | null): UseFetchResult<T> {
  const [state, setState] = useState<FetchState<T>>({
    url: null,
    data: null,
    error: null,
  });

  useEffect(() => {
    if (!url) return;

    const controller = new AbortController();

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }
        return res.json() as Promise<T>;
      })
      .then((json) => {
        if (controller.signal.aborted) return;
        setState({ url, data: json, error: null });
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        const message =
          err instanceof Error ? err.message : "Something went wrong.";
        setState({ url, data: null, error: message });
      });

    return () => controller.abort();
  }, [url]);

  if (!url) {
    return { data: null, loading: false, error: null };
  }

  if (state.url !== url) {
    return { data: null, loading: true, error: null };
  }

  return { data: state.data, loading: false, error: state.error };
}
