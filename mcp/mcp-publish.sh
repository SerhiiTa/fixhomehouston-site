#!/usr/bin/env bash
# Publishes a server.json to the official MCP Registry, proving domain ownership
# with a DNS TXT record. Run it on your own computer.
#
#   bash mcp-publish.sh key     <domain>                  create the key (once), show the DNS record
#   bash mcp-publish.sh publish <domain> [server.json]    check, log in and publish
#
# The private key stays in ~/.mcp-keys and must never be committed or shared.
set -euo pipefail

action="${1:-}"
domain="${2:-}"
file="${3:-server.json}"
if [[ -z "$domain" || ( "$action" != key && "$action" != publish ) ]]; then
  echo "usage: bash mcp-publish.sh key|publish <domain> [server.json]" >&2
  exit 2
fi
key="$HOME/.mcp-keys/$domain.pem"

public_record() {
  # The last 49 bytes of the DER public key are the compressed P-384 point.
  local pub
  pub="$(openssl ec -in "$key" -pubout -conv_form compressed -outform DER 2>/dev/null | tail -c 49 | base64 | tr -d '\n')"
  echo "v=MCPv1; k=ecdsap384; p=$pub"
}

if [[ "$action" == key ]]; then
  if [[ ! -f "$key" ]]; then
    mkdir -p "$HOME/.mcp-keys"
    chmod 700 "$HOME/.mcp-keys"
    (umask 077; openssl ecparam -name secp384r1 -genkey -noout -out "$key")
  fi
  echo
  echo "Add this DNS record for $domain (keep all existing records):"
  echo "  Type:  TXT"
  echo "  Name:  @"
  echo "  Value: $(public_record)"
  exit 0
fi

[[ -f "$key" ]] || { echo "No key yet. Run: bash mcp-publish.sh key $domain" >&2; exit 1; }
[[ -f "$file" ]] || { echo "File not found: $file" >&2; exit 1; }
command -v mcp-publisher >/dev/null || { echo "Install it first: brew install mcp-publisher" >&2; exit 1; }

# Also ask Google's public DNS: a home router can keep the old answer for hours.
records="$(dig +short TXT "$domain" || true; dig +short TXT "$domain" @8.8.8.8 || true)"
if [[ "${records//\"/}" != *"$(public_record)"* ]]; then
  echo "The DNS TXT record is not visible yet. Check it, wait a few minutes and try again." >&2
  exit 1
fi

url="$(sed -n 's/.*"url": *"\([^"]*\)".*/\1/p' "$file" | head -1)"
status="$(curl -sS -o /dev/null -w '%{http_code}' -X POST "$url" \
  -H 'Content-Type: application/json' -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"publish-check","version":"1"}}}')"
[[ "$status" == 200 ]] || { echo "MCP endpoint $url answered $status. Deploy the site first." >&2; exit 1; }

mcp-publisher validate "$file"

# DER layout of a P-384 private key: 8 header bytes, then the 48-byte key.
der="$(openssl ec -in "$key" -outform DER 2>/dev/null | od -An -v -tx1 | tr -d ' \n')"
[[ "${der:0:16}" == 3081a40201010430 ]] || { echo "Unexpected key format in $key" >&2; exit 1; }
# The key is passed through the environment so it does not show up in the process list.
MCP_PRIVATE_KEY="${der:16:96}" mcp-publisher login dns --algorithm ecdsap384 --domain "$domain"
mcp-publisher publish "$file"
mcp-publisher logout
