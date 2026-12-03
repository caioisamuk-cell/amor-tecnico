// Etapa 5: boatos. Nascem de testemunhas reais e circulam só por laços de amizade, aos poucos.
const Rumors={
  TIPOS:{namoro:['verdadeiro','está namorando com'],saida:['incompleto','anda saindo com'],distorcido:['mal interpretado','está dando em cima de']},
  sabeAlgo(s,c){return s.social.boatos.some(b=>b.sabem.includes(c.id)&&b.alvo!==c.id)},
  pendente(s,c){return s.social.boatos.find(b=>b.sabem.includes(c.id)&&b.alvo!==c.id&&!b.reagiu[c.id])},
  texto(s,b){
    const w=Characters.get(b.testemunha).nome.split(' ')[0],x=Characters.get(b.alvo).nome.split(' ')[0];
    return `${w} contou por aí que ${s.nome} ${this.TIPOS[b.tipo][1]} ${x}`;
  },
  nasceu(s,c,loc){
    const e=s.escola,bi=e.blocos[e.pos],v=Rel.get(s,c).v;
    const tipo=s.finais?.[c.id]?.tipo==='relacionamento'?'namoro':v>=40?'saida':(Math.random()<.15?'distorcido':null);
    if(!tipo||!loc)return null;
    const ts=Schedule.presentes(bi,e.dia,loc).map(x=>x.c).filter(w=>w.id!==c.id).sort(()=>Math.random()-.5);
    for(const w of ts){
      if(s.social.boatos.some(b=>b.alvo===c.id&&b.sabem.includes(w.id)))continue;
      if(Math.random()<w.personalidade.sociabilidade/20+.1){
        const b={id:s.social.boatos.length+1,dia:e.dia,tipo,alvo:c.id,testemunha:w.id,sabem:[w.id],reagiu:{}};
        s.social.boatos.push(b);return b;
      }
    }
    return null;
  },
  // um dia de circulação: cada portador pode contar a um amigo (ou, raramente, ao rival)
  espalhar(s){
    s.social.boatos.forEach(b=>{
      [...b.sabem].forEach(id=>{
        const c=Characters.get(id);
        if(Math.random()>=c.personalidade.sociabilidade*0.06)return;
        const alvos=[...c.relacoes.amigos,...(c.relacoes.rival&&Math.random()<.25?[c.relacoes.rival]:[])].filter(x=>!b.sabem.includes(x));
        if(alvos.length)b.sabem.push(alvos[Math.floor(Math.random()*alvos.length)]);
      });
    });
  },
  ouvir(s,b){
    if(s.social.ouvidos.some(o=>o.id===b.id))return;
    s.social.ouvidos.push({id:b.id,dia:b.dia,texto:this.texto(s,b),verdade:this.TIPOS[b.tipo][0]});
  }
};
