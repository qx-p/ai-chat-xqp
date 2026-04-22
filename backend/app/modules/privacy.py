import os
import subprocess
from fastapi import APIRouter

router = APIRouter()

def check_app_exists(app_name: str, paths: list):
    """Checks if an application exists in common paths or PATH."""
    for path in paths:
        if os.path.exists(path):
            return True
    try:
        subprocess.run(["where", app_name], capture_output=True, text=True, check=True)
        return True
    except (subprocess.CalledProcessError, FileNotFoundError):
        return False

@router.get("/check-tools")
async def check_tools():
    user_profile = os.environ.get("USERPROFILE", "C:\\Users\\Default")
    
    # Check VPNs
    vpns = [
        {"id": "proton", "name": "ProtonVPN", "cmd": "ProtonVPN", "path": "C:\\Program Files\\Proton\\VPN\\ProtonVPN.exe"},
        {"id": "mullvad", "name": "Mullvad VPN", "cmd": "mullvad-vpn", "path": "C:\\Program Files\\Mullvad VPN\\mullvad-vpn.exe"},
        {"id": "nord", "name": "NordVPN", "cmd": "NordVPN", "path": "C:\\Program Files\\NordVPN\\NordVPN.exe"}
    ]
    
    installed_vpns = [v for v in vpns if check_app_exists(v["cmd"], [v["path"]])]
    
    tools = {
        "firefox": {
            "name": "Mozilla Firefox",
            "cmd": "firefox",
            "installed": check_app_exists("firefox.exe", [
                "C:\\Program Files\\Mozilla Firefox\\firefox.exe",
                "C:\\Program Files (x86)\\Mozilla Firefox\\firefox.exe"
            ])
        },
        "tor": {
            "name": "Tor Browser",
            "cmd": f"{user_profile}\\Desktop\\Tor Browser\\Browser\\firefox.exe",
            "installed": check_app_exists("tor.exe", [
                f"{user_profile}\\Desktop\\Tor Browser\\Browser\\firefox.exe",
                f"{user_profile}\\Desktop\\Tor Browser\\Browser\\tor.exe",
                "C:\\Program Files\\Tor Browser\\Browser\\firefox.exe"
            ])
        },
        "vpn": {
            "name": "VPN Client",
            "installed": len(installed_vpns) > 0,
            "cmd": installed_vpns[0]["cmd"] if installed_vpns else "ProtonVPN", # Fallback to Proton
            "details": installed_vpns
        }
    }
    return tools

@router.post("/launch/{tool_id}")
async def launch_tool(tool_id: str):
    tools = await check_tools()
    if tool_id not in tools:
        return {"status": "error", "message": "Unknown tool"}
    
    tool = tools[tool_id]
    if not tool["installed"]:
        return {"status": "error", "message": "Not installed"}
    
    try:
        subprocess.Popen(["start", "", tool["cmd"]], shell=True)
        return {"status": "success"}
    except Exception as e:
        return {"status": "error", "message": str(e)}
