// Etapa 6: capítulos. A progressão depende do dia E das escolhas feitas (relações criadas).
const Capitulos={
  conhecidos(s){return Object.keys(s.rel||{}).length},
  maxAf(s){return Math.max(0,...Object.values(s.rel||{}).map(r=>r.v))},
  L:[null,
   {n:'Um novo começo',t:'Chegada à ETEC, apresentação e primeiros contatos.'},
   {n:'Rostos conhecidos',t:'Os corredores já parecem menos estranhos. Cada pessoa tem uma rotina, e você começa a decorá-las.',ok:(s)=>s.escola.dia>=2&&Capitulos.conhecidos(s)>=2},
   {n:'Entre turnos',t:'A escola não acaba quando a sua aula acaba. Agora você pode chegar mais cedo, ficar até mais tarde e até trocar de turno para encontrar outros rostos.',ok:(s)=>s.escola.dia>=4&&Capitulos.conhecidos(s)>=5},
   {n:'Laços e sentimentos',t:'Algumas conversas viram amizade e outras viram algo mais. Eventos especiais começam a acontecer, mas só para quem está no lugar e no horário certos.',ok:(s)=>s.escola.dia>=7&&Capitulos.maxAf(s)>=40},
   {n:'Escolhas',t:'Suas decisões anteriores começam a cobrar o preço. Os boatos circulam, e há quem espere uma resposta sua.',ok:(s)=>s.escola.dia>=10&&Capitulos.conhecidos(s)>=8},
   {n:'Festival escolar',t:'O Festival chegou. Há um baile à noite, e a escola inteira está misturada. É a hora de convidar alguém.',ok:(s)=>s.escola.dia>=14},
   {n:'Um novo capítulo',t:'O Festival terminou. Cada rota chega perto do seu desfecho. Converse com os personagens para concluir suas rotas.',ok:(s)=>s.escola.dia>=18}],
  titulo(s){const c=s.capitulo||1;return `Capítulo ${c} — ${this.L[c].n}`},
  verificar(s){
    const p=this.L[(s.capitulo||1)+1];
    if(p&&p.ok(s)){s.capitulo=(s.capitulo||1)+1;return this.L[s.capitulo]}
    return null;
  }
};
