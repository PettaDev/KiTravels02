export const sections = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'destinos', label: 'Destinos' },
  { id: 'blog', label: 'Blog' },
  { id: 'novidades', label: 'Novidades' },
  { id: 'gerador-ia', label: 'Gerador IA' },
  { id: 'formulario', label: 'Formulario' },
  { id: 'contato', label: 'Contato' },
];

export const heroOptions = [
  { key: 'viagens', icon: 'bed', label: 'Viagens' },
  { key: 'roteiros', icon: 'camera', label: 'O que fazer' },
  { key: 'gastos', icon: 'food', label: 'Gastos' },
  { key: 'voos', icon: 'plane', label: 'Voos' },
];

export const cards = [
  {
    name: 'Beira Rio',
    location: 'Rio de Janeiro, Brasil',
    price: 'R$500',
    image: '/8727eb9f7b1b334dbe49eaafe1968bc472c14fbf.jpg',
    desc: 'Decks sobre a água e clima carioca com piscina de borda infinita.',
  },
  {
    name: 'Azure Haven',
    location: 'Barcelona, Espanha',
    price: 'R$8.000',
    image: '/67ffd9ab33f677397c671e58bef352ebc410bf03.png',
    desc: 'Vista mediterrânea e suítes modernas para uma estadia relaxante.',
  },
  {
    name: 'The Infinity',
    location: 'Sydney, Australia',
    price: 'R$8.000',
    image: '/96978ab5005209dcaa684718f13a5811ce8d5619.png',
    desc: 'Conforto urbano com skyline australiano ao entardecer.',
  },
  {
    name: 'La Maison',
    location: 'Barcelona, Espanha',
    price: 'R$8.000',
    image: '/fd48658897b45ed4b49ab3f435b98a01b7f63ec1.png',
    desc: 'Arquitetura charmosa e piscinas que se integram ao jardim.',
  },
];

export const blogPosts = [
  {
    title: 'Top 5 praias para 2025',
    date: 'Jan 12, 2025',
    excerpt: 'Uma curadoria de praias brasileiras com voo facil e otimas diarias.',
    content:
      'Nordeste em alta com trechos aereos mais baratos na baixa temporada. Incluimos Jericoacoara, Maragogi e Itacare com roteiros de 4 a 6 dias, custos medios de alimentacao e dicas de pousadas pet friendly.',
  },
  {
    title: 'Checklist para viagem em grupo',
    date: 'Fev 02, 2025',
    excerpt: 'Roteiros, divisao de gastos e como evitar perrengues com amigos.',
    content:
      'Use um cofre de gastos por categoria, defina um responsavel por transporte e outro por hospedagem, e valide horarios no dia anterior. Incluimos briefing pre-viagem, modelo de rateio e combinados para evitar atritos.',
  },
  {
    title: 'Como escolher a moeda da viagem',
    date: 'Mar 18, 2025',
    excerpt: 'Dicas para definir a moeda principal e evitar taxas desnecessarias.',
    content:
      'Priorize a moeda local quando o pais for dolarizado; leve cartao com IOF reduzido para emergencias. Exemplos de EUR, USD e ARS com teto de cambio, melhor dia para comprar e limites diarios de saque.',
  },
];

export const newsItems = [
  {
    title: 'Nova integracao com voos',
    tag: 'Atualizacao',
    desc: 'Cadastro de voos com classe e bagagem ja disponivel.',
  },
  {
    title: 'Categorias de gastos revisadas',
    tag: 'Produto',
    desc: 'Melhoramos codigos e descricoes para ficar mais claro no app.',
  },
  {
    title: 'Roteiros com itens ordenados',
    tag: 'Lancamento',
    desc: 'Itens de roteiro agora suportam ordem e horarios na mesma tela.',
  },
  {
    title: 'Gerador de roteiro com IA',
    tag: 'IA',
    desc: 'Crie 3 cidades por pais, veja bandeira e descricoes longas e salve direto no banco.',
  },
];

export const dbData = {
  viagens: [
    { id: 1, titulo: 'Ferias no Sul 2025', descricao: 'Porto Alegre e Gramado', moeda: 'BRL' },
    { id: 2, titulo: 'Europa 2026', descricao: '2 semanas pela Europa', moeda: 'EUR' },
    { id: 3, titulo: 'Praias do Nordeste', descricao: 'Salvador e Morro de SP', moeda: 'BRL' },
  ],
  roteiros: [
    { id: 1, nome: 'Roteiro Porto Alegre', viagemId: 1, viagem: 'Ferias no Sul 2025' },
    { id: 2, nome: 'Roteiro Gramado', viagemId: 1, viagem: 'Ferias no Sul 2025' },
    { id: 3, nome: 'Roteiro Paris', viagemId: 2, viagem: 'Europa 2026' },
    { id: 4, nome: 'Roteiro Salvador', viagemId: 3, viagem: 'Praias do Nordeste' },
  ],
  itens: [
    { roteiroId: 1, titulo: 'Museu Ibere Camargo', tipo: 'ponto_turistico', data: '2025-12-21' },
    { roteiroId: 1, titulo: 'Churrascaria Gaucha', tipo: 'restaurante', data: '2025-12-21' },
    { roteiroId: 2, titulo: 'Lago Negro', tipo: 'ponto_turistico', data: '2025-12-23' },
    { roteiroId: 3, titulo: 'Torre Eiffel', tipo: 'ponto_turistico', data: '2026-06-12' },
    { roteiroId: 4, titulo: 'Pelourinho', tipo: 'ponto_turistico', data: '2025-11-07' },
  ],
  voos: [
    { viagemId: 1, numero: 'AZ1234', origem: 'GRU', destino: 'POA', companhia: 'Azul' },
    { viagemId: 1, numero: 'AZ5678', origem: 'POA', destino: 'GRU', companhia: 'Azul' },
    { viagemId: 2, numero: 'AF4321', origem: 'GRU', destino: 'CDG', companhia: 'Air France' },
    { viagemId: 3, numero: 'G31234', origem: 'CGH', destino: 'SSA', companhia: 'GOL' },
  ],
  categorias: [
    { codigo: 'HOSPEDAGEM', nome: 'Hospedagem' },
    { codigo: 'TRANSPORTE', nome: 'Transporte' },
    { codigo: 'ALIMENTACAO', nome: 'Alimentacao' },
    { codigo: 'LAZER', nome: 'Lazer' },
    { codigo: 'OUTROS', nome: 'Outros' },
  ],
  gastos: [
    { viagemId: 1, descricao: 'Passagens ida e volta', valor: '920.00', moeda: 'BRL', categoria: 'TRANSPORTE' },
    { viagemId: 1, descricao: 'Almoco em churrascaria', valor: '150.00', moeda: 'BRL', categoria: 'ALIMENTACAO' },
    { viagemId: 1, descricao: 'Hotel em Porto Alegre', valor: '800.00', moeda: 'BRL', categoria: 'HOSPEDAGEM' },
    { viagemId: 2, descricao: 'Passagem aerea SP-Paris', valor: '3500.00', moeda: 'EUR', categoria: 'TRANSPORTE' },
    { viagemId: 2, descricao: 'Hotel em Paris', valor: '1200.00', moeda: 'EUR', categoria: 'HOSPEDAGEM' },
    { viagemId: 3, descricao: 'Almoco no Pelourinho', valor: '200.00', moeda: 'BRL', categoria: 'ALIMENTACAO' },
    { viagemId: 3, descricao: 'Show de musica ao vivo', valor: '100.00', moeda: 'BRL', categoria: 'LAZER' },
  ],
};
