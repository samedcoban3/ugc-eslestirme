export interface RequestToken {
  id: number;
  signal: AbortSignal;
}

/**
 * Only the most recent request counts: starting a new one aborts the previous
 * one's signal and makes its token stale, so late responses can be ignored.
 */
export function createRequestGate() {
  let counter = 0;
  let controller: AbortController | null = null;

  return {
    next(): RequestToken {
      controller?.abort();
      controller = new AbortController();
      counter += 1;
      return { id: counter, signal: controller.signal };
    },
    isCurrent(token: RequestToken): boolean {
      return token.id === counter;
    },
  };
}
