"use strict";

class LocalSimulationAdapter {
  constructor() {
    this.actions = [];
  }

  async consultarDisponibilidade(context) {
    const action = { type: "consultar_disponibilidade", context, result: "simulado" };
    this.actions.push(action);
    return { ok: true, data: [], simulated: true };
  }

  async criarAgendamento(context) {
    const action = { type: "criar_agendamento", context, result: "simulado" };
    this.actions.push(action);
    return { ok: true, id: null, simulated: true };
  }

  async registrarPedido(context) {
    const action = { type: "registrar_pedido", context, result: "simulado" };
    this.actions.push(action);
    return { ok: true, id: null, simulated: true };
  }

  async encaminharHumano(context) {
    const action = { type: "encaminhar_humano", context, result: "simulado" };
    this.actions.push(action);
    return { ok: true, queued: false, simulated: true };
  }

  getActions() {
    return [...this.actions];
  }
}

if (typeof module !== "undefined") {
  module.exports = { LocalSimulationAdapter };
}
