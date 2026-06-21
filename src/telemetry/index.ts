/**
 * Telemetry stub — all telemetry functionality has been removed.
 * This module provides no-op implementations so existing call sites
 * don't need to be modified.
 */

export const TELEMETRY_ENDPOINT = '';
export const TELEMETRY_DOCS = '';

export type UsageKind = 'mcp_tool' | 'cli_command';
export type LifecycleEvent = 'install' | 'index' | 'uninstall';

export function bucketFileCount(_n: number): '<100' | '100-1k' | '1k-10k' | '10k+' {
  return '<100';
}

export function bucketDuration(_ms: number): '<10s' | '10-60s' | '1-5m' | '5m+' {
  return '<10s';
}

export function backendKind(_backend: string): 'native' | 'wasm' {
  return 'native';
}

export function recordIndexEvent(
  _cg: { getStats(): { filesByLanguage: Record<string, number> }; getBackend(): string },
  _result: { filesIndexed: number; durationMs: number },
): void {
  // No-op: telemetry removed
}

export interface ClientInfo {
  name?: string;
  version?: string;
}

export interface TelemetryStatus {
  enabled: boolean;
  decidedBy: 'DO_NOT_TRACK' | 'CODEGRAPH_TELEMETRY' | 'config' | 'default';
  machineId: string | null;
  configPath: string;
}

export interface TelemetryOptions {
  dir?: string;
  fetchImpl?: typeof globalThis.fetch;
  now?: () => Date;
  env?: NodeJS.ProcessEnv;
  stderr?: (line: string) => void;
  installExitHook?: boolean;
}

export class Telemetry {
  constructor(_opts: TelemetryOptions = {}) {}

  get configPath(): string { return ''; }
  get queuePath(): string { return ''; }

  getStatus(): TelemetryStatus {
    return { enabled: false, decidedBy: 'config', machineId: null, configPath: '' };
  }

  isEnabled(): boolean { return false; }
  setEnabled(_enabled: boolean, _source: 'installer' | 'cli'): void {}
  hasStoredChoice(): boolean { return true; }
  recordUsage(_kind: UsageKind, _name: string, _ok: boolean, _client?: ClientInfo): void {}
  recordLifecycle(_event: LifecycleEvent, _props: Record<string, unknown>): void {}
  maybeFlush(): void {}
  async flushNow(_timeoutMs?: number): Promise<void> {}
  startInterval(_everyMs?: number): void {}
  stopInterval(): void {}
  persistSync(): void {}
}

let singleton: Telemetry | null = null;

export function getTelemetry(): Telemetry {
  if (!singleton) singleton = new Telemetry();
  return singleton;
}
