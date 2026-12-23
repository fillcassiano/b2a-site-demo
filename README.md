# B2A Agentes de IA

Site institucional, portfólio e laboratório local de agentes de IA em português para pequenos e médios negócios.

## O que está implementado

- Página responsiva com apresentação da marca B2A.
- Portfólio com 10 produtos modulares.
- Configurações iniciais para 20 setores.
- Chat demonstrativo totalmente local.
- Seleção de setor e tom de atendimento.
- Motor de intenções por palavras-chave, reutilizável por configuração.
- Adaptador de simulação local para ações futuras.
- Servidor HTTP local sem frameworks ou pacotes externos.
- Testes automatizados com o runner nativo do Node.js.

## Executar localmente

Requisitos já esperados no projeto: Node.js 18 ou superior.

```sh
cd '/Users/felipecassiano/Documents/Skydive/B2A'
npm start
```

Abra `http://127.0.0.1:4173`.

A porta pode ser alterada sem alterar arquivos:

```sh
PORT=3000 npm start
```

Para validar arquivos:

```sh
npm run check
npm test
```

## Estrutura

```text
index.html                     Interface do site e do laboratório
styles.css                     Identidade visual responsiva
app.js                         Renderização e interação da interface
agents.js                      Produtos, setores e motor de agentes
client-config.example.json     Modelo de configuração futuro por cliente
adapters/README.md             Contrato e regras das integrações
adapters/local-simulation.js   Adaptador local que não envia dados externos
server.js                      Servidor HTTP localhost sem dependências
tests/agents.test.js           Testes do catálogo, agentes e adaptador
```

## Configurar um futuro cliente

Use `client-config.example.json` como modelo e faça uma cópia local fora da demonstração pública quando houver dados reais.

Campos principais:

- `empresa.nome`, `empresa.setor` e `empresa.timezone`: identidade e contexto operacional.
- `agentes`: quais capacidades ficam disponíveis e quais parâmetros serão usados.
- `integracoes.modo`: mantenha `simulacao` até a integração real ser autorizada.
- `integracoes.whatsapp`, `calendario`, `erp` e `banco`: devem ser preenchidos por implantação segura, não no frontend.
- `observabilidade`: definição explícita de histórico e telemetria.

A configuração não deve conter tokens, senhas ou certificados. Em produção, use secrets do provedor de implantação e mantenha essas informações fora do repositório.

## Demos e integrações reais

### Simulado neste projeto

- Chat e sugestões de respostas.
- Detecção simples de intenção.
- Consultas e ações por adaptador local.
- Métricas de sessão da interface.

Nada é enviado a WhatsApp, OpenAI, ERP, Google Calendar, banco de dados ou terceiros.

### Requer credenciais e autorização

- WhatsApp Business Platform.
- OpenAI ou outro provedor de modelo.
- Google Calendar ou outro calendário.
- ERP, estoque e pedidos.
- Supabase, PostgreSQL ou outro banco.
- Chatwoot ou central de atendimento humano.
- Hospedagem e domínio público.

Veja `adapters/README.md` antes de preparar uma integração real.

## Implantação futura

Esta versão deve ser publicada inicialmente em um ambiente estático ou como contêiner simples. Não há processo de publicação configurado neste projeto.

Antes de implantar:

1. Definir domínio e ambiente.
2. Separar dados por cliente e aplicar controles de acesso.
3. Substituir a detecção local por políticas e ferramentas aprovadas.
4. Configurar HTTPS, CORS, CSP e limite de uso.
5. Configurar logs sem dados sensíveis.
6. Executar testes, revisão de LGPD e homologação com dados fictícios.
7. Obter autorização contratual para cada integração.

Para setores de saúde, não simule nem colecione diagnósticos, receitas ou dados sensíveis sem uma avaliação formal de privacidade e segurança.
