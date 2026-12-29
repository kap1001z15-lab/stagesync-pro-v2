import type { DesktopBridgeConfig } from '../core/types';
import { canApplyAutoUpdate } from '../core/safety';

declare global {
  interface Window {
    __TAURI_INTERNALS__?: {
      invoke?: <T>(cmd: string, args?: Record<string, unknown>) => Promise<T>;
    };
  }
}

export function isTauriDesktop(): boolean {
  return typeof window !== 'undefined' && Boolean(window.__TAURI_INTERNALS__?.invoke);
}

async function tauriInvoke<T>(cmd: string, args?: Record<string, unknown>): Promise<T | null> {
  if (!isTauriDesktop()) return null;
  try {
    const mod = await import('@tauri-apps/api/core');
    return await mod.invoke<T>(cmd, args);
  } catch {
    return null;
  }
}

export async function getDesktopBridgeConfig(): Promise<DesktopBridgeConfig | null> {
  if (!isTauriDesktop()) return null;
  return await tauriInvoke<DesktopBridgeConfig>('get_bridge_config');
}

export async function checkWindowsFirewallStatus(): Promise<{ ok: boolean; detail: string } | null> {
  if (!isTauriDesktop()) return null;
  return await tauriInvoke<{ ok: boolean; detail: string }>('check_firewall_status');
}

export async function openDesktopDataFolder(): Promise<void> {
  await tauriInvoke<void>('open_data_folder');
}

export async function checkDesktopUpdateSafe(showRunning: boolean, sessionMode: string): Promise<{ available: boolean; version?: string; blocked?: boolean }> {
  if (!isTauriDesktop()) return { available: false };
  if (!canApplyAutoUpdate(showRunning, sessionMode)) {
    return { available: false, blocked: true };
  }
  const res = await tauriInvoke<{ available: boolean; version?: string }>('check_desktop_update');
  return res || { available: false };
}
