"""
MSAL Python Auth — Canonical pattern for Ken's local tools.

Requires: pip install msal python-dotenv

Usage:
  1. Set AZURE_CLIENT_ID in .env
  2. Set SCOPES to match your app's needs
  3. Call get_access_token() before any Graph API request
  4. First run opens browser for device-code sign-in; subsequent runs use cached token
"""

import os
import json
from pathlib import Path
from dotenv import load_dotenv
import msal

load_dotenv(Path(__file__).parent.parent / ".env", override=True)

CLIENT_ID  = os.environ.get("AZURE_CLIENT_ID")
AUTHORITY  = "https://login.microsoftonline.com/consumers"
SCOPES     = ["Files.ReadWrite"]  # adjust per app

TOKEN_CACHE = Path(__file__).parent.parent / ".token_cache.json"


def load_token_cache() -> msal.SerializableTokenCache:
    cache = msal.SerializableTokenCache()
    if TOKEN_CACHE.exists():
        cache.deserialize(TOKEN_CACHE.read_text())
    return cache


def save_token_cache(cache: msal.SerializableTokenCache) -> None:
    if cache.has_state_changed:
        TOKEN_CACHE.write_text(cache.serialize())


def get_access_token() -> str:
    """Get a valid access token, prompting device-flow login if needed."""
    cache = load_token_cache()
    app = msal.PublicClientApplication(
        CLIENT_ID,
        authority=AUTHORITY,
        token_cache=cache,
    )

    # Try silent refresh first (uses cached token)
    accounts = app.get_accounts()
    if accounts:
        result = app.acquire_token_silent(SCOPES, account=accounts[0])
        if result and "access_token" in result:
            save_token_cache(cache)
            return result["access_token"]

    # First run — device code flow (user approves in browser once)
    flow = app.initiate_device_flow(scopes=SCOPES)
    if "user_code" not in flow:
        raise RuntimeError(f"Failed to create device flow: {flow}")

    print("\n" + "-" * 60)
    print("ONE-TIME SIGN-IN REQUIRED")
    print("-" * 60)
    print(f"1. Open this URL: {flow['verification_uri']}")
    print(f"2. Enter this code: {flow['user_code']}")
    print("-" * 60 + "\n")

    result = app.acquire_token_by_device_flow(flow)
    if "access_token" not in result:
        raise RuntimeError(f"Auth failed: {result.get('error_description', result)}")

    save_token_cache(cache)
    return result["access_token"]
