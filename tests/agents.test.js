"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { B2A_PRODUCTS, B2A_SECTORS, createSectorAgent } = require("../agents.js");
const { LocalSimulationAdapter } = require("../adapters/local-simulation.js");

test("catálogo possui dez produtos modulares", () => {
  assert.equal(B2A_PRODUCTS.length, 10);
  assert.equal(new Set(B2A_PRODUCTS.map(product => product.name)).size, 10);
});

test("catálogo possui vinte setores configurados", () => {
  assert.equal(B2A_SECTORS.length, 20);
  assert.equal(new Set(B2A_SECTORS.map(sector => sector.id)).size, 20);
  for (const sector of B2A_SECTORS) {
    assert.ok(sector.greeting);
    assert.ok(sector.actions.length >= 3);
    assert.ok(sector.prompts.length >= 3);
  }
});

test("agente identifica intenção de agendamento", () => {
  const agent = createSectorAgent(B2A_SECTORS[0]);
  const result = agent.reply("Quero agendar uma aula para sexta-feira");
  assert.equal(result.intent, "Agendamento");
  assert.match(result.response, /demonstração|demo/i);
});

test("agente identifica pedido e encaminhamento humano", () => {
  const agent = createSectorAgent(B2A_SECTORS[0], "amigavel");
  assert.equal(agent.reply("Quero fazer um pedido").intent, "Venda ou pedido");
  assert.equal(agent.reply("Preciso falar com uma pessoa").intent, "Encaminhamento humano");
});

test("todos os setores podem criar um agente", () => {
  for (const sector of B2A_SECTORS) {
    const agent = createSectorAgent(sector, "direto");
    assert.equal(agent.sector.id, sector.id);
    assert.ok(agent.greet().length > 0);
  }
});

test("tom informado usa fallback seguro", () => {
  const agent = createSectorAgent(B2A_SECTORS[0], "desconhecido");
  assert.ok(agent.reply("Oi").response.length > 0);
});

test("adaptador local não cria dados externos", async () => {
  const adapter = new LocalSimulationAdapter();
  const result = await adapter.criarAgendamento({ horario: "14:00" });
  assert.equal(result.simulated, true);
  assert.equal(result.id, null);
  assert.equal(adapter.getActions()[0].type, "criar_agendamento");
});
