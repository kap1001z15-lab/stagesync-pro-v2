use rand::RngCore;
use serde::Serialize;
use std::fs;
use std::path::PathBuf;
use std::process::Command;
use std::sync::Mutex;
use tauri::{Manager, RunEvent, State};
use tauri_plugin_shell::process::CommandChild;
use tauri_plugin_shell::ShellExt;

#[derive(Default)]
struct BridgeProcessState {
    child: Mutex<Option<CommandChild>>,
    token: Mutex<String>,
    port: u16,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct DesktopBridgeConfig {
    ws_url: String,
    sync_url: String,
    http_url: String,
    lan_url: String,
    lan_ip: String,
    port: u16,
    token: String,
    is_desktop: bool,
    version: String,
}

#[derive(Serialize)]
struct FirewallStatus {
    ok: bool,
    detail: String,
}

#[derive(Serialize)]
struct UpdateCheckResult {
    available: bool,
    version: Option<String>,
}

fn app_data_dir() -> PathBuf {
    #[cfg(target_os = "windows")]
    {
        if let Ok(la) = std::env::var("LOCALAPPDATA") {
            return PathBuf::from(la).join("StageSyncPro");
        }
    }
    if let Ok(home) = std::env::var("HOME") {
        return PathBuf::from(home).join(".stagesync-pro");
    }
    PathBuf::from(".").join(".stagesync-pro")
}

fn load_or_create_token(data_dir: &PathBuf) -> String {
    let _ = fs::create_dir_all(data_dir);
    let tok_file = data_dir.join(".bridge_token");
    if let Ok(existing) = fs::read_to_string(&tok_file) {
        let trimmed = existing.trim().to_string();
        if trimmed.len() >= 24 {
            return trimmed;
        }
    }
    let mut raw = [0u8; 24];
    rand::thread_rng().fill_bytes(&mut raw);
    let hex: String = raw.iter().map(|b| format!("{:02x}", b)).collect();
    let _ = fs::write(&tok_file, &hex);
    hex
}

fn detect_lan_ip() -> String {
    match local_ip_address::local_ip() {
        Ok(ip) => ip.to_string(),
        Err(_) => "127.0.0.1".to_string(),
    }
}

#[tauri::command]
fn get_bridge_config(state: State<'_, BridgeProcessState>) -> DesktopBridgeConfig {
    let lan_ip = detect_lan_ip();
    let port = state.port;
    let token = state.token.lock().map(|g| g.clone()).unwrap_or_default();
    DesktopBridgeConfig {
        ws_url: format!("ws://127.0.0.1:{}/bridge", port),
        sync_url: format!("ws://{}:{}/sync", lan_ip, port),
        http_url: format!("http://127.0.0.1:{}", port),
        lan_url: format!("http://{}:{}", lan_ip, port),
        lan_ip,
        port,
        token,
        is_desktop: true,
        version: "16.0.0".to_string(),
    }
}

#[tauri::command]
fn check_firewall_status() -> FirewallStatus {
    #[cfg(target_os = "windows")]
    {
        let output = Command::new("netsh")
            .args([
                "advfirewall",
                "firewall",
                "show",
                "rule",
                "name=StageSync Pro LAN Hub (TCP 8765)",
            ])
            .output();
        match output {
            Ok(out) => {
                let ok = out.status.success();
                let txt = String::from_utf8_lossy(&out.stdout).to_string();
                FirewallStatus {
                    ok,
                    detail: if ok {
                        "Правило TCP 8765 активно".to_string()
                    } else {
                        txt.chars().take(120).collect()
                    },
                }
            }
            Err(e) => FirewallStatus {
                ok: false,
                detail: format!("Ошибка проверки Firewall: {}", e),
            },
        }
    }
    #[cfg(not(target_os = "windows"))]
    {
        FirewallStatus {
            ok: true,
            detail: "macOS/Linux firewall managed by OS".to_string(),
        }
    }
}

#[tauri::command]
fn open_data_folder() -> Result<(), String> {
    let dir = app_data_dir();
    let _ = fs::create_dir_all(&dir);
    #[cfg(target_os = "windows")]
    {
        Command::new("explorer")
            .arg(dir)
            .spawn()
            .map_err(|e| e.to_string())?;
    }
    #[cfg(target_os = "macos")]
    {
        Command::new("open")
            .arg(dir)
            .spawn()
            .map_err(|e| e.to_string())?;
    }
    #[cfg(target_os = "linux")]
    {
        Command::new("xdg-open")
            .arg(dir)
            .spawn()
            .map_err(|e| e.to_string())?;
    }
    Ok(())
}

#[tauri::command]
async fn check_desktop_update() -> UpdateCheckResult {
    // Graceful no-op until updater signing pubkey is configured in tauri.conf.json
    UpdateCheckResult {
        available: false,
        version: None,
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let data_dir = app_data_dir();
    let models_dir = data_dir.join("models");
    let _ = fs::create_dir_all(&models_dir);
    let tok_file = data_dir.join(".bridge_token");
    let token = load_or_create_token(&data_dir);
    let port: u16 = 8765;

    let bridge_state = BridgeProcessState {
        child: Mutex::new(None),
        token: Mutex::new(token),
        port,
    };

    let app = tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .plugin(tauri_plugin_process::init())
        .plugin(tauri_plugin_updater::Builder::new().build())
        .manage(bridge_state)
        .setup(move |app| {
            let parent_pid = std::process::id().to_string();
            let sidecar_cmd = app.shell().sidecar("stagesync-bridge").map(|cmd| {
                cmd.args([
                    "--host",
                    "0.0.0.0",
                    "--port",
                    "8765",
                    "--token-file",
                    &tok_file.to_string_lossy(),
                    "--models-dir",
                    &models_dir.to_string_lossy(),
                    "--parent-pid",
                    &parent_pid,
                ])
            });
            if let Ok(cmd) = sidecar_cmd {
                if let Ok((_rx, child)) = cmd.spawn() {
                    let st = app.state::<BridgeProcessState>();
                    let lock_res = st.child.lock();
                    if let Ok(mut guard) = lock_res {
                        *guard = Some(child);
                    }
                }
            }
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            get_bridge_config,
            check_firewall_status,
            open_data_folder,
            check_desktop_update
        ])
        .build(tauri::generate_context!())
        .expect("error while building StageSync Pro desktop app");

    app.run(|app_handle, event| {
        if let RunEvent::Exit = event {
            let st = app_handle.state::<BridgeProcessState>();
            let lock_res = st.child.lock();
            if let Ok(mut guard) = lock_res {
                if let Some(child) = guard.take() {
                    let _ = child.kill();
                }
            }
        }
    });
}
