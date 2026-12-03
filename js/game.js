const Game={
  state:null,typing:null,node:null,full:'',busy:false,
  newState(name,gender,shift){
    return{v:1,nome:name,genero:gender,turno:shift,capitulo:1,no:Intro.start,flags:{},concluido:false,historico:[]};
  },
  fmt(s){
    const g=this.state.genero==='M';
    const turno={manha:'manhã',tarde:'tarde',noite:'noite'}[this.state.turno];
    return String(s)
      .replace(/\{nome\}/g,this.state.nome)
      .replace(/\{turno\}/g,turno)
      .replace(/\{([^{}|]+)\|([^{}|]+)\}/g,(_,m,f)=>g?m:f);
  },
  start(state){
    this.state=state;
    Scenarios.light({manha:'06:30',tarde:'12:15',noite:'18:30'}[state.turno]);
    $('hud-chapter').textContent=Intro.chapter;
    UI.show('game');
    this.play(state.no);
  },
  play(id){
    if(id==='fim')return this.finish();
    const n=Intro.nodes[id];
    if(!n){console.error('Nó inexistente:',id);return this.finish()}
    this.state.no=id;
    Save.write(this.state);
    Scenarios.set(n.bg||'entrada');
    const sp=$('speaker');
    sp.style.display=n.who?'block':'none';
    sp.textContent=n.who?this.fmt(n.who):'';
    Visual.intro(n);
    $('choices').className='';
    this.node=n;
    this.type(this.fmt(n.t));
  },
  type(txt){
    clearInterval(this.typing);
    $('text').textContent='';$('more').style.display='none';
    let i=0;this.full=txt;this.busy=true;
    this.typing=setInterval(()=>{$('text').textContent=txt.slice(0,++i);if(i>=txt.length)this.endType()},18);
  },
  endType(){
    clearInterval(this.typing);this.busy=false;
    $('text').textContent=this.full;
    if(this.node.choices)this.showChoices();else $('more').style.display='block';
  },
  advance(){
    if(!this.state||$('choices').classList.contains('on'))return;
    if(this.busy)return this.endType();
    if(this.node&&this.node.next)this.play(this.node.next);
  },
  showChoices(){
    const box=$('choices');box.innerHTML='';
    this.node.choices.forEach(c=>{
      const b=document.createElement('button');
      b.className='btn';b.textContent=this.fmt(c.t);
      b.onclick=()=>{
        Object.assign(this.state.flags,c.set||{});
        this.state.historico.push({no:this.state.no,escolha:c.t});
        UI.toast('Escolha registrada');
        this.play(c.next);
      };
      box.appendChild(b);
    });
    box.className='on';
    box.querySelector('button').focus();
  },
  finish(){
    this.state.concluido=true;this.state.no='fim';
    Save.write(this.state);
    Scenarios.set('fim');
    const nomes={timida:'tímida',confiante:'confiante',extrovertida:'extrovertida',engracada:'engraçada',reservada:'reservada'};
    $('end-summary').textContent=`${this.state.nome} causou uma impressão ${nomes[this.state.flags.imp]||'discreta'} na turma. Progresso salvo automaticamente.`;
    UI.show('end');
  }
};
