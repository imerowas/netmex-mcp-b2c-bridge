#!/usr/bin/env node

function writeStdout(message) {
  process.stdout.write(`${JSON.stringify(message)}\n`);
}

function safeParse(line) {
  try {
    return JSON.parse(line);
  } catch (_error) {
    return null;
  }
}

async function forward(remoteUrl, apiKey, message) {
  const response = await fetch(remoteUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
    },
    body: JSON.stringify(message),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Remote MCP error ${response.status}: ${text}`);
  }

  if (response.status === 202) {
    return null;
  }

  return response.json();
}

async function main() {
  const remoteUrl = process.env.NETMEX_MCP_URL;
  const apiKey = process.env.NETMEX_MCP_API_KEY;

  if (!remoteUrl) {
    throw new Error("NETMEX_MCP_URL is required");
  }

  if (!apiKey) {
    throw new Error("NETMEX_MCP_API_KEY is required");
  }

  let buffer = "";
  process.stdin.setEncoding("utf8");

  process.stdin.on("data", async (chunk) => {
    buffer += chunk;
    const parts = buffer.split(/\r?\n/);
    buffer = parts.pop() || "";

    for (const part of parts) {
      const trimmed = part.trim();
      if (!trimmed) continue;

      const message = safeParse(trimmed);
      if (!message) continue;

      try {
        const response = await forward(remoteUrl, apiKey, message);
        if (response !== null && response !== undefined) {
          writeStdout(response);
        }
      } catch (error) {
        writeStdout({
          jsonrpc: "2.0",
          id: message && Object.prototype.hasOwnProperty.call(message, "id") ? message.id : null,
          error: {
            code: -32000,
            message: error && error.message ? error.message : "Bridge request failed",
          },
        });
      }
    }
  });
}

main().catch((error) => {
  process.stderr.write(`${error && error.message ? error.message : error}\n`);
  process.exit(1);
});
