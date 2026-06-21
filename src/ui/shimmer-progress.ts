/**
 * Shimmer progress stub — the animated progress UI has been removed.
 * This provides a simple plain-text progress implementation that
 * preserves the API contract so existing call sites work.
 */

export interface ShimmerProgress {
  onProgress: (progress: { phase: string; current: number; total: number; currentFile?: string }) => void;
  stop: () => Promise<void>;
}

export function createShimmerProgress(): ShimmerProgress {
  let lastPct = -1;
  return {
    onProgress: (progress) => {
      if (progress.total > 0) {
        const pct = Math.floor((progress.current / progress.total) * 100);
        if (pct >= lastPct + 10 || progress.current === progress.total) {
          lastPct = pct;
          process.stderr.write(`\r  ${progress.phase}: ${progress.current}/${progress.total} (${pct}%)`);
          if (progress.current === progress.total) process.stderr.write('\n');
        }
      }
    },
    stop: async () => {
      process.stderr.write('\n');
    },
  };
}
