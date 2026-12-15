// Imersão "Do chat aos agentes inteligentes na captação" (turma 1).
// Informações dadas pelo Diego em 15/12/2026. Não invente nada aqui: o que não foi
// definido fica como "[A detalhar]" e a seção correspondente fica escondida.

export const curso = {
  turma: 'agentes-ia-2027-01',
  titulo: 'Do chat aos agentes inteligentes na captação',
  subtitulo: 'A criação de um agente de IA para ajudar a sua associação a captar recursos',
  instrutor: 'Diego Valois (Data10)',
  formato: 'Imersão presencial de um dia',
  data: 'Terça-feira, 19 de janeiro de 2027',
  dataCurta: '19/01/2027',
  inscricoesAte: '18/01/2027',
  horario: '8h30 às 12h00 e 13h30 às 17h30',
  almoco: 'Almoço livre (não incluído), das 12h00 às 13h30',
  coffee: 'Coffee break à tarde',
  local: {
    nome: 'Terzo Contabilidade',
    endereco: 'Av. Expedicionários, 481, Expedicionários',
    cidade: 'João Pessoa/PB',
    cep: 'CEP 58041-010',
    mapa:
      'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent('Av. Expedicionários, 481, Expedicionários, João Pessoa - PB, 58041-010'),
  },
  investimento: 'R$ 250,00',
  investimentoNota: 'por pessoa',
  vagas: 15,
  pagamento: 'Pix ou cartão de crédito em até 3x',
  levar: 'Notebook próprio. Você usa o Claude no plano gratuito.',
  contato: {
    telefone: '(83) 3034-7181',
    tel: 'tel:+558330347181',
    whatsapp: 'https://wa.me/558330347181',
  },
  // Rota pública da função "fichas" (escritório da Data10, ADR 0064): situação e links do Asaas.
  situacaoUrl:
    'https://wqvopxhtseggbeglkdox.supabase.co/functions/v1/fichas/curso?turma=agentes-ia-2027-01',
  // Cadastro antes do pagamento (ADR 0065 do escritório): o formulário manda para esta rota,
  // que grava a inscrição e devolve o link de pagamento do Asaas daquela inscrição.
  inscricaoUrl: 'https://wqvopxhtseggbeglkdox.supabase.co/functions/v1/fichas/curso-inscricao',
  maxParcelas: 3,
  // Versão do aviso de privacidade aceito no formulário (data da página /curso/privacidade/).
  avisoVersao: '2026-12-15',
} as const;

export const entregas = [
  { titulo: 'Mapa de tarefas da associação', texto: 'As tarefas da rotina organizadas, com 3 prioridades para começar.' },
  { titulo: 'Regras de uso da IA', texto: 'O que pode e o que não pode ir para a IA na sua associação.' },
  { titulo: 'Dois agentes funcionando', texto: 'Dois agentes criados e testados no Claude durante o dia.' },
  { titulo: 'Calendário de agentes', texto: 'O que pedir aos agentes a cada dia, semana ou mês.' },
];

export const agentes = [
  { nome: 'Monitor de editais', texto: 'Prepara a lista de editais abertos que combinam com a associação, para a equipe conferir.' },
  { nome: 'O que falta para o edital', texto: 'Compara o edital com a situação da associação e lista o que ainda falta.' },
  { nome: 'Redator de projetos', texto: 'Prepara um rascunho do texto do projeto a partir das informações da associação.' },
  { nome: 'Relatório de atividades', texto: 'Organiza as anotações do período em um rascunho de relatório.' },
  { nome: 'Carta a apoiadores', texto: 'Prepara rascunhos de cartas e mensagens para apoiadores e parceiros.' },
];

export const perguntas = [
  { p: 'Preciso saber programar?', r: 'Não. O curso é para quem trabalha em associações: gestão, secretaria, equipe administrativa e captação.' },
  { p: 'Preciso pagar alguma ferramenta?', r: 'Não. No curso, você usa o Claude no plano gratuito.' },
  { p: 'O que preciso levar?', r: 'Seu notebook.' },
  { p: 'O almoço está incluído?', r: 'Não. O almoço é livre, das 12h00 às 13h30. À tarde há coffee break.' },
  { p: 'A inscrição é por pessoa?', r: 'Sim. O investimento é de R$ 250,00 por pessoa. Se a associação for com duas pessoas, cada uma faz a sua inscrição.' },
  { p: 'Como faço a inscrição?', r: 'Clique em "Inscreva-se", preencha o cadastro do participante e escolha a forma de pagamento. No fim do cadastro, aparece o botão para pagar no Asaas, por Pix ou cartão de crédito em até 3x. O link de pagamento vale por 30 minutos, e a vaga fica garantida quando o pagamento é confirmado.' },
  { p: 'Em nome de quem sai a nota fiscal?', r: 'Em nome de quem paga: pessoa física (CPF) ou associação (CNPJ).' },
  { p: 'Até quando posso me inscrever?', r: 'Até 18/01/2027, ou até as vagas acabarem.' },
];
