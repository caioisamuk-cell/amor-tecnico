// Etapa 3: tela da escola (plano do dia, mapa, encontros).
const School={
  s:null,local:null,
  start(state){
    this.s=state;state.concluido=true;
    Rep.ini(state);Especiais.init(state);Finais.init(state);state.capitulo=state.capitulo||1;
    if(!state.escola)state.escola={dia:1,plano:null,blocos:[],pos:0,trocaSemana:-1,encontros:{},log:[]};
    UI.show('school');
    const e=state.escola;
    e.plano&&e.blocos.length&&e.pos<e.blocos.length?this.showBlock():this.showPlan();this.save();
  },
  save(){if(!Save.write(this.s))UI.toast('Não foi possível salvar o progresso')},
  veil(){const e=this.s.escola,b=Schedule.BLOCOS[e.blocos[e.pos]];Scenarios.light(b?b.h:({manha:'09:30',tarde:'15:30',noite:'21:00'}[this.s.turno]))},
  head(){
    const e=this.s.escola,b=e.blocos.length?Schedule.BLOCOS[e.blocos[e.pos]]:null;
    $('sc-head').textContent=`Semana ${Schedule.semana(e.dia)}, ${Schedule.DIAS[Schedule.wd(e.dia)]} (dia ${e.dia})`+(b?` — ${b.h}, ${b.nome}`:'');
    $('hud-chapter').textContent=Capitulos.titulo(this.s);$('sc-chapter').textContent=Capitulos.titulo(this.s);
  },
  showPlan(){
    Visual.clear();
    const s=this.s,e=s.escola;Scenarios.light({manha:'09:30',tarde:'15:30',noite:'21:00'}[s.turno]);Scenarios.set('entrada');
    $('sc-map').style.display='none';$('sc-plan').style.display='block';$('sc-msg').textContent='';
    e.plano=null;e.blocos=[];e.pos=0;Eventos.gerar(s);this.head();
    const nomes={normal:'Rotina normal (só o intervalo do seu turno)',cedo:'Chegar mais cedo (antes da aula)',tarde:'Ficar na escola até mais tarde'};
    const box=$('sc-plans');box.innerHTML='';
    Schedule.planosDisponiveis(s.turno,e.dia,s.capitulo).forEach(p=>{
      const b=document.createElement('button');b.className='btn';b.textContent=nomes[p];
      b.onclick=()=>{e.plano=p;e.blocos=Schedule.blocosDoPlano(s.turno,p);e.pos=0;this.save();this.showBlock()};
      box.appendChild(b);
    });
    const t=$('sc-shift');t.innerHTML='';
    if(Schedule.podeTrocar(s)){
      ['manha','tarde','noite'].filter(x=>x!==s.turno).forEach(x=>{
        const b=document.createElement('button');b.className='btn ghost';
        b.textContent='Trocar para '+{manha:'a manhã',tarde:'a tarde',noite:'a noite'}[x]+' (1 vez por semana)';
        b.onclick=()=>{s.turno=x;e.trocaSemana=Schedule.semana(e.dia);this.save();UI.toast('Turno trocado');this.showPlan()};
        t.appendChild(b);
      });
    }
    $('sc-hint').textContent=[Schedule.pista(s),Especiais.pistas(s)].filter(Boolean).join(' ');
  },
  showBlock(){
    Visual.clear();
    const e=this.s.escola;this.veil();
    $('sc-plan').style.display='none';$('sc-map').style.display='block';
    Talk.ativo=false;$('sc-skip').disabled=false;this.local=null;Scenarios.set('entrada');$('sc-ev').textContent='';$('sc-places').style.display='';$('sc-talk').style.display='none';this.head();$('sc-who').innerHTML='';$('sc-msg').textContent='Escolha um lugar para explorar.';
    const g=$('sc-places');g.innerHTML='';
    Object.entries(Schedule.LOCAIS).forEach(([id,nome])=>{
      const b=document.createElement('button');b.className='btn';b.textContent=nome;
      b.onclick=()=>{Scenarios.set(id);this.local=id;this.look(id)};g.appendChild(b);
    });
    const ex=$('sc-ex');ex.innerHTML='';const s=this.s,turnoBloco=Schedule.BLOCOS[e.blocos[e.pos]].turno;
    (s.cenarios||[]).forEach(x=>{
      const c=Characters.get(x.c),b=document.createElement('button');b.className='btn';
      const ok=c.turno===turnoBloco&&!this.jaConversou(c);b.disabled=!ok;
      b.textContent=`${x.nome} (com ${c.nome.split(' ')[0]})`+(ok?'':' — fora do turno dele(a)');
      b.onclick=()=>{this.local='exclusivo';Scenarios.exclusivo(x.c,x.n,x.nome);this.talk(c)};ex.appendChild(b);
    });
    if(s.capitulo===6){const b=document.createElement('button');b.className='btn primary';b.textContent='Festival escolar';b.onclick=()=>this.festival();ex.appendChild(b)}
    $('sc-skip').textContent=e.pos+1<e.blocos.length?'Avançar para o próximo horário':'Encerrar o dia';
  },
  look(id){
    const e=this.s.escola,bi=e.blocos[e.pos],box=$('sc-who');box.innerHTML='';
    const ps=Schedule.presentes(bi,e.dia,id);
    $('sc-msg').textContent=ps.length?`Em ${Schedule.LOCAIS[id]}:`:`${Schedule.LOCAIS[id]}: ninguém conhecido por aqui agora.`;
    const s=this.s,ev=Eventos.em(s,bi,id);
    $('sc-ev').innerHTML=ev.map(x=>'• '+x.texto).join('<br>');
    ev.forEach(x=>{if(!s.social.mural.some(m=>m.texto===x.texto&&m.dia===x.dia)){s.social.mural.push({dia:x.dia,texto:x.texto});this.save()}});
    ps.forEach(({c})=>{
      const b=document.createElement('button');b.className='btn';
      const n=e.encontros[c.id]||0;
      b.textContent=`${c.nome} (${c.curso}, ${c.serie}º ${c.turma})`+(n?` — já conversaram ${n}x`:' — novo');
      b.disabled=this.jaConversou(c);b.onclick=()=>this.talk(c);box.appendChild(b);
      const ev=Especiais.disponivel(s,c);
      if(ev&&!this.jaConversou(c)){const x=document.createElement('button');x.className='btn primary';x.textContent='Evento especial: '+ev.nome;
        x.onclick=()=>{if(Talk.ativo||this.jaConversou(c))return;this.local='exclusivo';e.encontros[c.id]=(e.encontros[c.id]||0)+1;e.log.push({dia:e.dia,bloco:bi,id:c.id,local:this.local});this.save();Talk.evento(c,s,ev)};box.appendChild(x)}
    });
  },
  jaConversou(c){const e=this.s.escola;return e.log.some(x=>x.dia===e.dia&&x.bloco===e.blocos[e.pos]&&x.id===c.id)},
  talk(c){
    if(Talk.ativo||this.jaConversou(c))return;
    const e=this.s.escola;
    e.encontros[c.id]=(e.encontros[c.id]||0)+1;
    e.log.push({dia:e.dia,bloco:e.blocos[e.pos],id:c.id,local:this.local});
    $('sc-msg').textContent='';this.save();
    Talk.start(c,this.s);
  },
  next(){
    const e=this.s.escola;
    if(Talk.ativo)return;
    if(e.pos+1<e.blocos.length){e.pos++;this.save();this.showBlock()}
    else{
      e.dia++;Rumors.espalhar(this.s);
      const perd=Especiais.fechar(this.s),cap=Capitulos.verificar(this.s);
      this.s.social.perdidos=(this.s.social.perdidos||[]).concat(perd.map(x=>`Dia ${e.dia-1}: "${x.nome}"`));
      this.save();UI.toast(perd.length?'Você perdeu um evento especial':'Novo dia');this.showPlan();
      if(cap)this.cartao(cap);
    }
  }
};
$('btn-school').onclick=()=>School.start(Game.state);
$('sc-skip').onclick=()=>School.next();
$('sc-rels').onclick=()=>School.rels();
$('rels-close').onclick=()=>$('rels').classList.remove('on');
School.rels=function(){
  const s=this.s,l=Characters.all.filter(c=>s.rel&&s.rel[c.id]);
  $('rels-list').innerHTML=l.length?l.map(c=>{const v=s.rel[c.id].v;return `<div class="relrow"><b>${c.nome}</b> <small>${Rel.stage(v)}${Rel.compat(s,c.id)?'':' (só amizade)'} · ${s.rel[c.id].conversas||0} conversas${s.finais&&s.finais[c.id]?' · '+Finais.NOME[s.finais[c.id].tipo]:''}</small><div class="bar"><i style="width:${v}%"></i></div></div>`}).join(''):'<p class="muted">Você ainda não conversou com ninguém.</p>';
  $('rels').classList.add('on');
};
$('sc-social').onclick=()=>School.social();
$('social-close').onclick=()=>$('social').classList.remove('on');
School.social=function(){
  const s=this.s,so=s.social,bar=(n,v)=>`<div class="relrow"><b>${n}</b> <small>${Rep.nivel(v)} (${v})</small><div class="bar"><i style="width:${v}%"></i></div></div>`;
  const li=a=>a.length?'<ul>'+a.slice(-8).reverse().join('')+'</ul>':'<p class="muted">Nada ainda.</p>';
  $('social-body').innerHTML=bar('Popularidade',so.popularidade)+bar('Confiança',so.confianca)+
    `<p class="muted">Interesses românticos ativos: ${Rep.interesses(s).length}</p><h3>Boatos que chegaram a você</h3>`+
    li(so.ouvidos.map(o=>`<li>Dia ${o.dia}: ${escapeHTML(o.texto)} <small>(${o.verdade})</small></li>`))+
    '<h3>Mural: o que você viu</h3>'+li(so.mural.map(m=>`<li>Dia ${m.dia}: ${escapeHTML(m.texto)}</li>`))+'<h3>Oportunidades perdidas</h3>'+li((so.perdidos||[]).map(p=>`<li>${escapeHTML(p)}</li>`));
  $('social').classList.add('on');
};
School.festival=function(){
  const s=this.s,box=$('sc-who');box.innerHTML='';Scenarios.set('festival');this.local='festival';
  const conhecidos=Characters.all.filter(c=>s.rel&&s.rel[c.id]).sort((a,b)=>s.rel[b.id].v-s.rel[a.id].v).slice(0,6);
  $('sc-msg').textContent=conhecidos.length?'No Festival, todos os turnos se misturam:':'Você ainda não conhece ninguém para encontrar aqui.';
  conhecidos.forEach(c=>{const b=document.createElement('button');b.className='btn';b.textContent=c.nome;b.disabled=this.jaConversou(c);b.onclick=()=>this.talk(c);box.appendChild(b)});
};
School.cartao=function(c){
  $('ch-t').textContent=Capitulos.titulo(this.s);$('ch-p').textContent=c.t;$('chapter').classList.add('on');
};
$('ch-ok').onclick=()=>$('chapter').classList.remove('on');
$('sc-menu').onclick=()=>UI.title();
