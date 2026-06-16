# Netmex MCP B2C Bridge

Bridge `stdio` para Claude Desktop que conecta con el servidor remoto B2C MCP de Netmex.

## Variables de entorno

```env
NETMEX_MCP_URL=https://netmex-api-staging-0455fe68d15a.herokuapp.com/mcp/b2c
NETMEX_MCP_API_KEY=tu_api_key
```

## Uso local

```bash
npm start
```

## Claude Desktop

Ejemplo de `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "netmex-b2c": {
      "command": "npx",
      "args": ["-y", "netmex-mcp-b2c-bridge"],
      "env": {
        "NETMEX_MCP_URL": "https://netmex-api-staging-0455fe68d15a.herokuapp.com/mcp/b2c",
        "NETMEX_MCP_API_KEY": "tu_api_key"
      }
    }
  }
}
```

`npx` descargara y ejecutara el paquete automaticamente la primera vez. La API key real solo va en `env`, no en el repo.

## Que expone

- `search_properties`

## Sitios

- `netmex`: propiedades comerciales
- `casasenmx`: casas
- `depasenmx`: departamentos
