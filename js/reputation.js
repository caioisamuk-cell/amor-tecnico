// Etapa 5: reputação. Nada é penalidade universal: cada personagem reage pela própria personalidade.
const Rep={
  ini(s){s.social=s.social||{popularidade:30,confianca:50,boatos:[],ouvidos:[],mural:[],evDia:0,eventos:[]}},
  clamp(v){return Math.max(0,Math.min(100,v))},
  pop(s,d){if(d)s.social.popularidade=this.clamp(s.social.popularidade+d)},
  conf(s,d){if(d)s.social.confianca=this.clamp(s.social.confianca+d)},
  nivel(v){return v>=75?'Alta':v>=45?'Média':v>=25?'Baixa':'Péssima'},
  // só personagens ciumentos que souberam de algo reagem mal a quem tem baixa confiança
  mod(c,s){return c.personalidade.ciume>=6&&s.social.confianca<40&&Rumors.sabeAlgo(s,c)?-1:0},
  // interesses românticos ativos (afinidade >= 60 em rota compatível)
  interesses(s){return Characters.all.filter(c=>s.rel&&s.rel[c.id]&&s.rel[c.id].v>=60&&Rel.compat(s,c.id))}
};
