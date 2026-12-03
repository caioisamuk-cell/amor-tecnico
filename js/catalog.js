const Catalog={
  filtro:'todos',
  turnoNome:{manha:'Manhã',tarde:'Tarde',noite:'Noite'},
  gen(){const s=Save.load();return s?s.genero:null},
  open(){this.render();UI.show('catalog')},
  render(){
    const g=this.gen(),f=$('cat-filters');if(!g&&this.filtro==='rom')this.filtro='todos';
    f.innerHTML='';
    [['todos','Todos'],['manha','Manhã'],['tarde','Tarde'],['noite','Noite'],['rom','Românticos']].forEach(([k,l])=>{
      if(k==='rom'&&!g)return;
      const b=document.createElement('button');
      b.className='btn'+(this.filtro===k?' on':'');b.textContent=l;
      b.onclick=()=>{this.filtro=k;this.render()};f.appendChild(b);
    });
    let list=Characters.all;
    if(this.filtro==='rom')list=Characters.pretendentes(g);
    else if(this.filtro!=='todos')list=Characters.byShift(this.filtro);
    $('cat-info').textContent=(g?`Protagonista ${g==='M'?'masculino':'feminino'}: só personagens ${g==='M'?'masculinos':'femininos'} têm rota romântica. `:'Inicie um jogo para ver a compatibilidade romântica. ')+`${list.length} personagens.`;
    $('cat-list').innerHTML=list.map(c=>this.card(c,g)).join('');
  },
  card(c,g){
    const p=c.personalidade,r=c.rotina,rel=x=>Characters.get(x).nome.split(' ')[0];
    const tag=g?`<span class="tag ${Characters.canRomance(g,c.id)?'ok':'no'}">${Characters.canRomance(g,c.id)?'rota romântica':'rota bloqueada'}</span>`:'';
    const row=(k,v)=>`<dt>${k}</dt><dd>${v}</dd>`;
    return `<details><summary><img class="cat-avatar" src="assets/characters/${c.id}.png" alt="" loading="lazy"><span>${c.nome}<small>${c.curso}, ${c.serie}º ano, ${this.turnoNome[c.turno]}</small></span>${tag}</summary><dl>`+
      row('Idade / turma',`${c.idade} anos, turma ${c.serie}º ${c.turma}`)+
      row('Aparência',c.aparencia)+
      row('Personalidade',`timidez ${p.timidez}/10, sociabilidade ${p.sociabilidade}/10, estudo ${p.estudo}/10, ciúme ${p.ciume}/10, humor ${p.humor}`)+
      row('Gostos',c.gostos.join(', '))+row('Desgostos',c.desgostos.join(', '))+
      row('Hobbies',c.hobbies.join(', '))+row('Matéria favorita',c.materiaFavorita)+
      row('História',c.historia)+row('Prefere',c.preferenciaRomantica)+row('Dificuldade',c.dificuldade)+
      row('Rotina',`chega ${r.chegada} (${r.dias}); intervalo: ${r.intervalo}; atividade: ${r.atividade}`)+
      row('Relações',`amigos: ${c.relacoes.amigos.map(rel).join(', ')}${c.relacoes.rival?`; rival: ${rel(c.relacoes.rival)}`:''}`)+
      row('Cenários exclusivos',c.cenariosExclusivos.join(', '))+
      row('Frase',`"${c.fraseCaracteristica}"`)+row('Evento especial',c.eventoEspecial)+
      row('Finais',Object.keys(c.finais).join(', '))+`</dl></details>`;
  }
};
$('btn-catalog').onclick=()=>Catalog.open();
$('cat-back').onclick=()=>UI.title();
