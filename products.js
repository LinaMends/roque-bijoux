/* =====================================================================
   CONFIGURAÇÕES DA LOJA  —  edite aqui
   ===================================================================== */
window.STORE = {
  nome: "Roque Bijoux",
  // Número da vendedora com DDI+DDD, só dígitos. Ex.: "5521999999999"
  // (o link do WhatsApp dela não aparece publicamente no Instagram, então preencha aqui)
  whatsapp: "5524992488586",
  instagram: "https://www.instagram.com/roquebijoux/",
};

/* =====================================================================
   CATÁLOGO  —  cada produto: categoria (Anéis, Colares, Brincos, Pulseiras)
   e metal ("prata" ou "dourado"). Preços conforme as legendas do Instagram.
   ===================================================================== */
window.PRODUCTS = [
  { id: 1,  nome: "Trio de Brincos Escaminha",                 categoria: "Brincos",   metal: "prata",   preco: 15.00, img: "img/p01.jpg", desc: "Trio de brincos escaminha, disponível em outra cor." },
  { id: 2,  nome: "Conjunto Colar e Brinco Escamas",           categoria: "Colares",   metal: "prata",   preco: 22.00, img: "img/p02.jpg", desc: "Colar e brinco de escamas combinando, em aço inox." },
  { id: 3,  nome: "Trio de Brincos Escamas",                   categoria: "Brincos",   metal: "prata",   preco: 14.00, img: "img/p03.jpg", desc: "Trio de brincos escamas." },
  { id: 4,  nome: "Bracelete Versace Aço Prata",               categoria: "Pulseiras", metal: "prata",   preco: 27.00, img: "img/p04.jpg", desc: "Bracelete estilo grego em aço prata. Também disponível em dourado por R$ 29,00 (peça pelo WhatsApp)." },
  { id: 5,  nome: "Bracelete Flor Martelada Aço Dourado",      categoria: "Pulseiras", metal: "dourado", preco: 26.00, img: "img/p05.jpg", desc: "Bracelete flor martelada na cor dourada." },
  { id: 6,  nome: "Bracelete Flor Martelada Aço",              categoria: "Pulseiras", metal: "prata",   preco: 24.00, img: "img/p06.jpg", desc: "Bracelete flor martelada em aço." },
  { id: 7,  nome: "Pulseira Fita Grossa Aço Dourado",          categoria: "Pulseiras", metal: "dourado", preco: 22.00, img: "img/p07.jpg", desc: "Pulseira fita grossa em aço dourado." },
  { id: 8,  nome: "Colar Estrela Madrepérola Ponto de Luz",    categoria: "Colares",   metal: "dourado", preco: 32.00, img: "img/p08.jpg", desc: "Colar estrela madrepérola com correntes ponto de luz, aço dourado." },
  { id: 9,  nome: "Brinco Folha Desenhada Orgânica Dourado",   categoria: "Brincos",   metal: "dourado", preco: 18.00, img: "img/p09.jpg", desc: "Brinco folha desenhada orgânica em aço dourado." },
  { id: 10, nome: "Anel Regulável",                            categoria: "Anéis",     metal: "prata",   preco: 14.00, img: "img/p10.jpg", desc: "Anéis reguláveis em aço." },
  { id: 11, nome: "Brinco Mini Trevo Aço",                     categoria: "Brincos",   metal: "prata",   preco: 15.00, img: "img/p11.jpg", desc: "Brinco mini trevo em aço." },
  { id: 12, nome: "Colar Ponto de Luz",                        categoria: "Colares",   metal: "prata",   preco: 18.00, img: "img/p12.jpg", desc: "Colar ponto de luz em aço." },
];

/* =====================================================================
   ELOGIOS E FEEDBACKS  —  TEXTOS DE EXEMPLO: troque pelos depoimentos
   reais das clientes (prints do Instagram/WhatsApp).
   ===================================================================== */
window.FEEDBACKS = [
  { titulo: "Amei as peças!",        texto: "As joias chegaram lindas e muito bem embaladas. Não alergiou e o brilho é lindo!", nome: "Cliente Roque Bijoux" },
  { titulo: "Atendimento maravilhoso", texto: "Fui muito bem atendida pelo WhatsApp, tirou todas as minhas dúvidas e a entrega foi rápida.", nome: "Cliente Roque Bijoux" },
  { titulo: "Recomendo!",            texto: "Qualidade ótima e preço justo. Já comprei mais de uma vez e voltarei sempre.", nome: "Cliente Roque Bijoux" },
  { titulo: "Pele sensível aprova",  texto: "Tenho alergia a bijuteria e nunca tive problema com as peças da Roque Bijoux.", nome: "Cliente Roque Bijoux" },
  { titulo: "Presente perfeito",     texto: "Comprei de presente e a embalagem estava um charme. A presenteada amou!", nome: "Cliente Roque Bijoux" },
];
