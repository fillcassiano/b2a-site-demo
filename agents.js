"use strict";

const B2A_PRODUCTS = [
  { name: "B2A Connect", description: "Atendimento ao cliente e encaminhamento humano.", icon: "C" },
  { name: "B2A Sales", description: "Qualificação de leads e conversão de vendas.", icon: "S" },
  { name: "B2A Agenda", description: "Agendamentos, confirmações e lembretes.", icon: "A" },
  { name: "B2A Stock", description: "Consulta e controle básico de estoque.", icon: "K" },
  { name: "B2A Buyer", description: "Compras, fornecedores e reposição.", icon: "B" },
  { name: "B2A Finance", description: "Cobranças e lembretes financeiros.", icon: "F" },
  { name: "B2A Loyalty", description: "Fidelização e recuperação de clientes.", icon: "L" },
  { name: "B2A Delivery", description: "Pedidos, entregas e atualizações.", icon: "D" },
  { name: "B2A Insights", description: "Indicadores e inteligência gerencial.", icon: "I" },
  { name: "B2A Manager", description: "Assistente operacional para gestores.", icon: "M" }
];

const B2A_SECTORS = [
  { id: "academias", name: "Academias", icon: "🏋", greeting: "Olá! Posso ajudar com planos, aulas ou matrícula?", actions: ["Consultar planos", "Agendar aula experimental", "Renovar matrícula", "Recuperar alunos inativos"], prompts: ["Quero conhecer os planos", "Posso agendar uma aula experimental?", "Como faço para renovar minha matrícula?"] },
  { id: "varejo", name: "Varejo", icon: "🛍", greeting: "Olá! Posso ajudar a encontrar um produto ou concluir uma compra?", actions: ["Consultar produtos", "Informar disponibilidade", "Orientar compra", "Registrar pedido"], prompts: ["Vocês têm este produto?", "Quais são as opções disponíveis?", "Como faço para comprar?"] },
  { id: "pizzarias", name: "Pizzarias", icon: "🍕", greeting: "Olá! Quer montar um pedido ou acompanhar uma entrega?", actions: ["Apresentar cardápio", "Montar pedido", "Calcular entrega", "Acompanhar pedido"], prompts: ["Qual é o cardápio hoje?", "Quero fazer um pedido", "Meu pedido já saiu?"] },
  { id: "saloes", name: "Salões de beleza", icon: "✂", greeting: "Olá! Posso consultar horários ou agendar um atendimento?", actions: ["Consultar serviços", "Agendar horário", "Confirmar visita", "Recuperar clientes"], prompts: ["Quero agendar um corte", "Quais horários você tem disponível?", "Posso confirmar meu horário?"] },
  { id: "restaurantes", name: "Restaurantes", icon: "🍽", greeting: "Olá! Posso ajudar com reservas, cardápio ou pedidos?", actions: ["Reservar mesa", "Consultar cardápio", "Registrar pedido", "Confirmar presença"], prompts: ["Gostaria de reservar uma mesa", "Vocês têm mesa para quatro pessoas?", "Qual é o cardápio?"] },
  { id: "distribuidoras", name: "Distribuidoras", icon: "📦", greeting: "Olá! Posso apresentar produtos, fazer orçamento ou registrar reposição?", actions: ["Consultar catálogo", "Gerar orçamento", "Registrar pedido", "Acompanhar reposição"], prompts: ["Preciso de um orçamento", "Quais produtos estão disponíveis?", "Como acompanho meu pedido?"] },
  { id: "supermercados", name: "Supermercados", icon: "🛒", greeting: "Olá! Posso ajudar com ofertas, produtos ou pedido para entrega?", actions: ["Consultar ofertas", "Buscar produtos", "Registrar pedido", "Verificar disponibilidade"], prompts: ["Quais são as ofertas de hoje?", "Vocês têm entrega?", "Quero fazer uma compra"] },
  { id: "clinicas", name: "Clínicas", icon: "⚕", greeting: "Olá! Posso ajudar com informações administrativas e agendamentos?", actions: ["Agendar consulta", "Confirmar horário", "Orientar preparo", "Encaminhar chamada"], prompts: ["Preciso agendar uma consulta", "Quais horários estão disponíveis?", "Como confirmar meu agendamento?"] },
  { id: "odontologia", name: "Odontologia", icon: "🦷", greeting: "Olá! Posso ajudar com consultas, retornos e agendamentos?", actions: ["Agendar consulta", "Retomar orçamento", "Enviar lembrete", "Confirmar presença"], prompts: ["Quero agendar uma avaliação", "Gostaria de falar sobre meu orçamento", "Qual é o próximo passo?"] },
  { id: "oficinas", name: "Oficinas", icon: "🔧", greeting: "Olá! Posso ajudar com orçamento, agendamento ou andamento do serviço?", actions: ["Solicitar orçamento", "Agendar avaliação", "Informar status", "Confirmar retirada"], prompts: ["Preciso fazer um orçamento", "Como está meu carro?", "Quero agendar uma revisão"] },
  { id: "farmacias", name: "Farmácias", icon: "💊", greeting: "Olá! Posso verificar disponibilidade geral e orientar o encaminhamento ao farmacêutico?", actions: ["Consultar disponibilidade", "Encaminhar receita", "Informar retirada", "Orientar procura"], prompts: ["Vocês têm este medicamento?", "Como funciona a consulta com o farmacêutico?", "Posso reservar para retirada?"] },
  { id: "hoteis", name: "Hotéis", icon: "🏨", greeting: "Olá! Posso consultar disponibilidade ou ajudar com sua reserva?", actions: ["Consultar disponibilidade", "Reservar hospedagem", "Informar serviços", "Atender hóspede"], prompts: ["Quais quartos estão disponíveis?", "Gostaria de fazer uma reserva", "Quais são as instalações do hotel?"] },
  { id: "airbnb", name: "Airbnb", icon: "🏠", greeting: "Olá! Posso ajudar com check-in, orientações ou suporte à estadia?", actions: ["Enviar orientações", "Orientar check-in", "Responder dúvidas", "Acionar anfitrião"], prompts: ["Como faço o check-in?", "Qual é o endereço e horário de entrada?", "Preciso de suporte durante a estadia"] },
  { id: "autoescolas", name: "Autoescolas", icon: "🚗", greeting: "Olá! Posso ajudar com matrículas, aulas e documentação?", actions: ["Apresentar cursos", "Orientar documentação", "Agendar aulas", "Informar processo"], prompts: ["Quero fazer minha matrícula", "Quais documentos são necessários?", "Posso agendar minha próxima aula?"] },
  { id: "universidades", name: "Universidades", icon: "🎓", greeting: "Olá! Posso ajudar com cursos, matrículas ou atendimento da secretaria?", actions: ["Apresentar cursos", "Orientar matrícula", "Informar documentação", "Encaminhar secretaria"], prompts: ["Quais cursos vocês oferecem?", "Como faço minha inscrição?", "Preciso falar com a secretaria"] },
  { id: "imobiliarias", name: "Imobiliárias", icon: "🏢", greeting: "Olá! Posso identificar o imóvel ideal e agendar uma visita?", actions: ["Qualificar interessado", "Buscar imóveis", "Agendar visita", "Enviar propostas"], prompts: ["Estou procurando um apartamento", "Vocês têm casas para aluguel?", "Quero agendar uma visita"] },
  { id: "petshops", name: "Pet shops", icon: "🐾", greeting: "Olá! Posso ajudar com banho, tosa, produtos ou recompra?", actions: ["Agendar banho e tosa", "Consultar produtos", "Registrar recompra", "Lembrar vacinação"], prompts: ["Quero agendar banho e tosa", "Quais produtos vocês recomendam?", "Quando vence minha próxima compra?"] },
  { id: "oticas", name: "Óticas", icon: "👓", greeting: "Olá! Posso ajudar com produtos, orçamento ou acompanhamento de pedidos?", actions: ["Consultar armações", "Solicitar orçamento", "Informar produção", "Acompanhar entrega"], prompts: ["Vocês têm armações para óculos?", "Como está meu pedido?", "Preciso de uma avaliação"] },
  { id: "construcao", name: "Materiais de construção", icon: "🏗", greeting: "Olá! Posso montar uma cotação e consultar disponibilidade?", actions: ["Solicitar cotação", "Consultar estoque", "Calcular entrega", "Registrar pedido"], prompts: ["Preciso fazer uma cotação", "Vocês entregam na região?", "Quero consultar disponibilidade"] },
  { id: "agropecuarias", name: "Agropecuárias", icon: "🌱", greeting: "Olá! Posso ajudar com produtos, disponibilidade e reposição?", actions: ["Consultar produtos", "Montar pedido", "Informar entrega", "Planejar reposição"], prompts: ["Quais produtos estão disponíveis?", "Preciso fazer um pedido", "Vocês fazem entrega?"] }
];

function createSectorAgent(sector, tone = "profissional") {
  if (!sector) throw new Error("Setor não informado.");

  const tonePrefix = {
    profissional: "Posso ajudar.",
    amigavel: "Claro, será um prazer ajudar!",
    direto: "Entendido."
  }[tone] || "Posso ajudar.";

  return {
    sector,
    tone,
    greet() {
      return sector.greeting;
    },
    reply(message) {
      const text = String(message || "").toLowerCase();
      let intent = "Informação geral";
      let response = "";

      if (/agend|reserv|marca|horário|data|aula|consulta|visita/.test(text)) {
        intent = "Agendamento";
        response = `${tonePrefix} Nesta demonstração, posso mostrar os próximos passos: escolha a opção desejada e confirme o horário. Em uma implantação real, os horários serão consultados no sistema configurado.`;
      } else if (/compr|pedido|cotação|cotacao|orcamento|orçamento|planos?|preço|valor/.test(text)) {
        intent = "Venda ou pedido";
        response = `${tonePrefix} Posso organizar as opções e registrar uma solicitação. Nesta demo, nenhum pedido real é enviado; em produção, o registro seguirá o ERP ou sistema configurado.`;
      } else if (/humano|atendente|falar com|funcionário|pessoa|operador/.test(text)) {
        intent = "Encaminhamento humano";
        response = `${tonePrefix} Vou preparar o contexto da conversa para transferência ao atendimento humano. A demo não abre uma fila real.`;
      } else if (/disponível|disponibilidade|estoque|produto|cardápio|cardapio|tem/.test(text)) {
        intent = "Consulta de disponibilidade";
        response = `${tonePrefix} Posso consultar a disponibilidade cadastrada. Nesta demonstração, os dados são ilustrativos e não representam estoque real.`;
      } else if (/status|andamento|acompanhar|entrega|pedido/.test(text)) {
        intent = "Acompanhamento";
        response = `${tonePrefix} Posso localizar o acompanhamento informado pelo cliente. Em produção, esta resposta será obtida da integração autorizada.`;
      } else if (/oi|olá|ola|bom dia|boa tarde|boa noite|ajuda/.test(text)) {
        intent = "Boas-vindas";
        response = sector.greeting;
      } else {
        intent = "Informação geral";
        response = `${tonePrefix} Entendi sua solicitação sobre o setor de ${sector.name}. Esta resposta é uma demonstração; antes da implantação real, aplicaremos a base de conhecimento e as integrações autorizadas pela empresa.`;
      }

      return { intent, response, actionsSuggested: sector.actions.slice(0, 3) };
    }
  };
}

const B2A_DEMO_AGENT = createSectorAgent(B2A_SECTORS[0]);

if (typeof module !== "undefined") {
  module.exports = { B2A_PRODUCTS, B2A_SECTORS, createSectorAgent };
}
