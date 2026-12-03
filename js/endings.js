// Etapa 7: finais individuais. Rejeição não encerra o jogo; todas as rotas podem ser concluídas.
const Finais={
  NOME:{relacionamento:'Final de Relacionamento',romantico:'Final Romântico',amizade:'Final de Amizade',rejeicao:'Final de Rejeição'},
  init(s){s.finais=s.finais||{}},
  // afinidade efetiva: considera evento vivido, festival, confiança e exclusividade (só para quem é ciumento)
  eff(s,c){
    const p=c.personalidade,ev=Especiais.lista.find(e=>e.quem===c.id),fez=ev&&s.espec.feitos[ev.id];
    let e=Rel.get(s,c).v+(fez?5:0)+(s.festival&&s.festival.com===c.id&&s.festival.tipo==='romantico'?5:0);
    if(p.ciume>=6&&s.social.confianca<40)e-=10;
    if(p.ciume>=6&&Rep.interesses(s).some(x=>x.id!==c.id))e-=8;
    return e;
  },
  avaliar(s,c){
    const e=this.eff(s,c);
    if(Rel.compat(s,c.id)){if(e>=95)return 'relacionamento';if(e>=75)return 'romantico'}
    return e>=40?'amizade':'rejeicao';
  },
  texto(s,c,tipo){
    const n=c.nome.split(' ')[0],ev=Especiais.lista.find(e=>e.quem===c.id),fez=ev&&s.espec.feitos[ev.id],cen=fez?ev.cen:c.cenariosExclusivos[0];
    const base={
      relacionamento:`Em ${cen}, ${n} não esconde mais nada. ${fez?`Desde "${ev.nome}", `:''}${n} sabia o que sentia. "${c.fraseCaracteristica}", diz, rindo, e segura a sua mão.`,
      romantico:`Depois de meses de conversas, ${n} confessa o que sente, em ${cen}. Ainda há medo no ar, mas há também vontade de tentar.`,
      amizade:`${n} sorri: vocês construíram algo raro, uma amizade de verdade. ${c.historia}`,
      rejeicao:`${n} agradece a sinceridade, mas prefere manter distância. Isso não define você, e a escola continua cheia de histórias para viver.`
    }[tipo];
    return `${base} ${c.finais[tipo]}`;
  },
  concluir(s,c){
    const tipo=this.avaliar(s,c),texto=this.texto(s,c,tipo);
    s.finais[c.id]={tipo,dia:s.escola.dia,texto};Save.write(s);
    Talk.ativo=false;$('sc-talk').style.display='none';
    const rom=tipo==='relacionamento'||tipo==='romantico';
    Scenarios.exclusivo(c.id,rom?2:1,rom?c.cenariosExclusivos[1]:c.cenariosExclusivos[0]);
    $('en-title').textContent=`${this.NOME[tipo]} — ${c.nome}`;$('en-text').textContent=texto;
    UI.show('ending');
  },
  galeria(s){
    const n=Object.keys(s.finais).length;
    return `<p class="muted">${n} de 30 rotas concluídas.</p>`+Characters.all.map(c=>{
      const f=s.finais[c.id];
      return f?`<details><summary>${c.nome} — ${this.NOME[f.tipo]}</summary><p>${escapeHTML(f.texto)}</p></details>`:`<details><summary class="muted">${c.nome} — rota em aberto</summary></details>`;
    }).join('');
  }
};
