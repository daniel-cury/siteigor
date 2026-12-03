/* =====================================================================
   CONTEÚDO DO SITE — este é o ÚNICO arquivo que precisa ser editado
   para as atualizações do dia a dia.
   ---------------------------------------------------------------------
   Regras simples para não quebrar nada:
   • Textos sempre entre aspas: "assim".
   • Cada item de uma lista termina com vírgula: { ... },
   • Se o texto tiver aspas duplas dentro, use aspas curvas “ ” ou simples '.
   Se algo ficar errado, o GitHub NÃO publica a mudança e mostra o erro
   (o site no ar continua funcionando com a versão anterior).
   ===================================================================== */

window.SITE = {

  /* ---------------- CONTATO ---------------- */
  contato: {
    whatsapp: "5511981239957",                 // só números, com 55 + DDD
    whatsappExibicao: "(11) 98123-9957",       // como aparece escrito no site
    mensagemWhatsapp: "Olá Igor! Vim pelo site e gostaria de agendar uma sessão.",
    instagram: "igorventurinishiatsu",         // só o @, sem o @
    email: "contact.igorventurini@gmail.com",
    taggo: "https://taggo.one/igorventurinimassagem",
  },

  /* ---------------- GOOGLE ---------------- */
  google: {
    nota: "5,0",
    totalAvaliacoes: 18,                       // atualize de vez em quando
    linkPerfil: "https://www.google.com/maps/place/?q=place_id:ChIJq87jaB1fzpQRYC9q8CH7o6E",
    linkAvaliar: "https://search.google.com/local/writereview?placeid=ChIJq87jaB1fzpQRYC9q8CH7o6E",
    buscaMapa: "Igor Venturini Massoterapia",  // o que a janela do mapa procura
  },

  /* ---------------- HORÁRIOS ---------------- */
  horarios: [
    { dias: "Seg a sex", horas: "8h às 14h" },
    { dias: "Sáb",       horas: "8h às 19h" },
    { dias: "Dom",       horas: "9h às 14h" },
  ],

  /* ---------------- SERVIÇOS E PREÇOS ----------------
     A ordem aqui é a ordem no site. Para remover, apague o bloco { ... },
     Para adicionar, copie um bloco inteiro e edite. */
  servicos: [
    {
      nome: "Shiatsu",
      detalhe: "1 hora · corpo inteiro",
      descricao: "Terapia corporal completa baseada nos meridianos da Medicina Tradicional Chinesa. Pressão com palmas e polegares, alongamentos e mobilizações suaves para liberar tensões e reequilibrar corpo e mente.",
      preco: "R$ 120",
    },
    {
      nome: "Quick Massagem",
      detalhe: "20 minutos · cadeira ergonômica",
      descricao: "Sem troca de roupa. Foco em costas e lombar, ombros, pescoço, braços e mãos — um respiro rápido no meio de uma semana cheia.",
      preco: "R$ 40",
    },
    {
      nome: "Massagem Craniofacial",
      detalhe: "20 minutos · rosto, crânio e couro cabeludo",
      descricao: "Indicada para dores de cabeça tensionais e para quem aperta ou range os dentes (bruxismo). Alívio profundo de onde a tensão costuma se esconder.",
      preco: "R$ 40",
    },
    {
      nome: "Massagem de Mãos",
      detalhe: "20 minutos",
      descricao: "Para mãos e punhos que trabalham o dia todo — digitação, esforço repetitivo, cansaço. Um cuidado pequeno com efeito grande.",
      preco: "R$ 40",
    },
  ],

  /* ---------------- FOTOS ----------------
     1) Suba a foto para a pasta  assets/fotos/  (qualquer nome, .jpg/.jpeg/.png/.webp)
     2) Escreva o nome do arquivo aqui.
     Pode mandar a foto direto do celular: o site redimensiona sozinho ao publicar.
     Se o arquivo não existir, aparece um espaço reservado discreto. */
  fotos: {
    principal: "hero.jpg",      // topo do site (vertical)
    retrato:   "perfil.jpg",    // seção "Sobre mim"
    sessao:    "sessao-1.jpg",  // seção "Para quem é"
    galeria: [                  // quantas quiser; a legenda é opcional
      { arquivo: "galeria-1.jpg", legenda: "" },
      { arquivo: "galeria-2.jpg", legenda: "" },
      { arquivo: "galeria-3.jpg", legenda: "" },
      { arquivo: "galeria-4.jpg", legenda: "" },
    ],
  },

  /* ---------------- COMENTÁRIOS DO GOOGLE ----------------
     Copie do Google e cole aqui. Os primeiros aparecem primeiro. */
  avaliacoes: [
    {
      nome: "Vivianne K.",
      data: "novembro de 2026",
      texto: "Foi perfeita, desde o momento em que cheguei fui recebida muito bem com um chá delicioso e um escalda pés pré massagem que fez toda diferença com aroma de ervas foi delicioso. A massagem em si é excelente, o Igor é um super profissional. Aprovadissimo",
    },
    {
      nome: "Ana Carolina C.",
      data: "novembro de 2026",
      texto: "Fiz uma sessão com o Igor durante uma despedida de solteira e foi, sem dúvida, a melhor surpresa! Uma experiência incrível, que combina técnica, sensibilidade e cuidado. A precisão dos pontos de pressão, o alívio das tensões e a sensação de relaxamento profundo fizeram toda a diferença. Saí renovada! Recomendo muito!",
    },
    {
      nome: "Regina M.",
      data: "novembro de 2026",
      texto: "Excelente profissional com muito conhecimento da massoterapia. De extrema confiança! E com o atendimento atencioso e cuidadoso às necessidades do cliente. Recomendo!",
    },
    {
      nome: "Nathália F.",
      data: "novembro de 2026",
      texto: "A massagem tirou minha dor com as mãos, profissional excelente, respeitoso, trabalho impecável! Recomendo muito!",
    },
    {
      nome: "Hamilton I.",
      data: "novembro de 2026",
      texto: "Atendimento maravilhoso! Profissional muito atencioso, sempre perguntando como estava a intensidade da força, atento as respostas do corpo e sempre explicando cada movimento! Me ajudou bastante em saber a causa da minha dor e me ensinou alongamentos para reduzir a tensão muscular!",
    },
  ],
};
