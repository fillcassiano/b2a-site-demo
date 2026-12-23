# Adaptadores e integrações

Os adaptadores desta pasta definem a fronteira entre o agente local e sistemas externos.

## Estado atual

- A demonstração do site usa `createSectorAgent`, totalmente local.
- Nenhum adaptador contém credenciais ou envia dados para terceiros.
- WhatsApp, calendário, ERP, banco de dados e inteligência externa não estão implementados como integração real.

## Contrato futuro

Cada adaptação real deve implementar, conforme necessário:

```js
class AdapterExemplo {
  async identificarDisponibilidade(contexto) {}
  async criarAgendamento(contexto) {}
  async registrarPedido(contexto) {}
  async encaminharHumano(contexto) {}
}
```

## Requisitos antes de integrar

1. Obter autorização contratual do cliente.
2. Configurar contas e credenciais pelo ambiente de implantação.
3. Definir minimização de dados, retenção e logs.
4. Adicionar testes com dados fictícios.
5. Revisar LGPD, especialmente para clínicas, odontologia e outros setores sensíveis.
6. Usar secrets fornecidos pelo ambiente, nunca arquivos versionados ou variáveis no frontend.

Não use o adaptador real até o usuário fornecer contas e credenciais de forma segura.
