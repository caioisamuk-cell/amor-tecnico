// Etapa 5: acontecimentos independentes entre os personagens (o protagonista só os vê se estiver lá).
const Eventos={
  CRUSH:[['ravi','helena'],['joao','lia'],['lucas','rafa_f'],['caio','paula'],['otavio','gabi'],['theo','sofia'],['andre','tati'],['miguel','bruna']],
  T:{
    amigos:['{a} e {b} dividem um lanche e riem de alguma piada interna.','{a} ajuda {b} a revisar a matéria, sem pressa.','{a} e {b} combinam algo para o fim de semana.'],
    rival:['{a} e {b} discutem baixinho sobre quem entregou o melhor trabalho.','{a} ignora {b} de propósito; o clima está pesado.','{a} e {b} disputam o mesmo equipamento, e ninguém cede.'],
    crush:['{a} olha de longe para {b} e finge que está lendo.','{a} deixa cair o caderno quando {b} passa.','{a} ensaia coragem para falar com {b}, mas desiste.']
  },
  rnd(seed){let x=seed*9301+49297;return()=>((x=(x*9301+49297)%233280)/233280)},
  gerar(s){
    const dia=s.escola.dia;if(s.social.evDia===dia)return;
    const r=this.rnd(dia+7),L=[];
    Characters.all.forEach(a=>{
      a.relacoes.amigos.forEach(id=>{const b=Characters.get(id);if(a.id<b.id&&a.turno===b.turno)L.push(['amigos',a,b])});
      const rv=a.relacoes.rival&&Characters.get(a.relacoes.rival);if(rv&&a.turno===rv.turno)L.push(['rival',a,rv]);
    });
    this.CRUSH.forEach(([x,y])=>{const a=Characters.get(x),b=Characters.get(y);if(a.turno===b.turno)L.push(['crush',a,b])});
    const evs=[];
    for(let i=0;i<4&&L.length;i++){
      const [tipo,a,b]=L.splice(Math.floor(r()*L.length),1)[0];
      const loc=Schedule.onde(a,Schedule.indiceInt(a.turno),dia);
      if(!loc)continue;
      const t=this.T[tipo][Math.floor(r()*3)].replace('{a}',a.nome.split(' ')[0]).replace('{b}',b.nome.split(' ')[0]);
      evs.push({dia,bi:Schedule.indiceInt(a.turno),loc,tipo,texto:t});
    }
    s.social.eventos=evs;s.social.evDia=dia;
  },
  em(s,bi,loc){return s.social.eventos.filter(e=>e.bi===bi&&e.loc===loc)}
};

// Etapa 6: eventos especiais (um por pretendente), perdíveis e com segunda chance.
const Especiais={
  lista:Characters.all.map((c,i)=>({id:'ev_'+c.id,quem:c.id,nome:c.eventoEspecial,cen:c.cenariosExclusivos[0],cen2:c.cenariosExclusivos[1],
    jan:[8+(i%7),10+(i%7)],segunda:i%2===1})),
  get(id){return this.lista.find(e=>e.id===id)},
  init(s){s.espec=s.espec||{feitos:{},janela:{},perdidos:{}};s.cenarios=s.cenarios||[]},
  janela(s,ev){return s.espec.janela[ev.id]||ev.jan},
  // disponível: capítulo 4+, dentro da janela, afinidade mínima 30 e ainda não feito
  disponivel(s,c){
    const ev=this.lista.find(e=>e.quem===c.id);if(!ev||s.espec.feitos[ev.id]||s.espec.perdidos[ev.id])return null;
    const j=this.janela(s,ev),d=s.escola.dia;
    return (s.capitulo||1)>=4&&d>=j[0]&&d<=j[1]&&(s.rel?.[c.id]?.v||0)>=30?ev:null;
  },
  // ao virar o dia: eventos cuja janela passou são perdidos (alguns ganham uma segunda janela)
  fechar(s){
    const novos=[];if((s.capitulo||1)<4)return novos;
    this.lista.forEach(ev=>{
      if(s.espec.feitos[ev.id]||s.espec.perdidos[ev.id])return;
      const j=this.janela(s,ev);
      if(s.escola.dia<=j[1]||(s.capitulo||1)<4&&s.escola.dia<j[0])return;
      if(ev.segunda&&!s.espec.janela[ev.id]){s.espec.janela[ev.id]=[15,17]}
      else{s.espec.perdidos[ev.id]=s.escola.dia;novos.push(ev)}
    });
    return novos;
  },
  pistas(s){
    const d=s.escola.dia,r=[];
    this.lista.forEach(ev=>{
      if(s.espec.feitos[ev.id]||s.espec.perdidos[ev.id]||(s.capitulo||1)<4)return;
      const j=this.janela(s,ev);if(d>=j[0]-1&&d<=j[1]&&r.length<2)r.push(`Corre o boato de que "${ev.nome}" vai rolar em breve. Quem estiver por perto na hora certa verá.`);
    });
    return r.join(' ');
  },
  // libera o 2º cenário exclusivo com a rota romântica (afinidade 60+ em rota compatível)
  liberar(s,c){
    const ev=this.lista.find(e=>e.quem===c.id);if(!ev||!s.espec.feitos[ev.id])return;
    if(Rel.get(s,c).v>=60&&Rel.compat(s,c.id)&&!s.cenarios.some(x=>x.c===c.id&&x.n===2)){
      s.cenarios.push({c:c.id,n:2,nome:ev.cen2});UI.toast('Novo cenário exclusivo: '+ev.cen2);
    }
  }
};
