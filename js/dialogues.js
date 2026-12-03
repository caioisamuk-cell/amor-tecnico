// Roteiro como dados. Tokens: {nome}, {turno}, {masc|fem}.
const Intro={
 start:'i1',
 chapter:'Capítulo 1 — Um novo começo',
 nodes:{
  i1:{bg:'rua',t:'Primeiro dia na ETEC de Guarulhos. O céu de {turno} está aberto e o coração de {nome} não para quieto.',next:'i2'},
  i2:{bg:'entrada',t:'Portão, uniforme, crachá de {novo aluno|nova aluna}. Todo mundo parece já se conhecer.',next:'i3'},
  i3:{bg:'entrada',who:'{nome}',t:'(Respira fundo. Sala... qual era mesmo a sala?)',choices:[
    {t:'Pedir informação ao porteiro.',set:{ajuda:'porteiro'},next:'i4a'},
    {t:'Seguir as placas e se virar sozinho.',set:{ajuda:'sozinho'},next:'i4b'}]},
  i4a:{bg:'entrada',who:'Seu Valdir (porteiro)',p:'V',t:'Primeiro dia? Segundo andar, corredor da direita. Boa sorte, {rapaz|moça}!',next:'i5'},
  i4b:{bg:'corredor',t:'Depois de duas voltas erradas, {nome} encontra a escada certa. Quase atrasado.',next:'i5'},
  i5:{bg:'corredor',t:'No corredor, um cartaz anuncia o Festival Escolar. Ao longe, alguém ri alto. A porta da sala está aberta.',next:'i6'},
  i6:{bg:'sala',who:'Professor Almeida',p:'A',t:'Bom dia, pessoal! Temos {um novo aluno|uma nova aluna} hoje. Pode se apresentar!',next:'i7'},
  i7:{bg:'sala',t:'Todos os olhares se voltam para {nome}. O silêncio dura um segundo longo demais.',next:'i8'},
  i8:{bg:'sala',who:'{nome}',t:'Como se apresentar?',choices:[
    {t:'Tímida: "O-oi... eu sou {nome}. Prazer."',set:{imp:'timida'},next:'r_timida'},
    {t:'Confiante: "Oi! Sou {nome}. Vim para aprender e fazer a diferença."',set:{imp:'confiante'},next:'r_confiante'},
    {t:'Extrovertida: "E aí, galera! Sou {nome}, e já aviso: adoro conversar!"',set:{imp:'extrovertida'},next:'r_extro'},
    {t:'Engraçada: "Sou {nome}. Se eu errar a sala, finjam que foi proposital."',set:{imp:'engracada'},next:'r_graca'},
    {t:'Reservada: "{nome}. Só isso por enquanto."',set:{imp:'reservada'},next:'r_reserv'}]},
  r_timida:{bg:'sala',who:'Colega ao fundo',p:'?',t:'{Ele parece gentil|Ela parece gentil}... só ficou nervoso(a), né?',next:'i9'},
  r_confiante:{bg:'sala',who:'Colega ao fundo',p:'?',t:'Nossa, que postura. Vai dar o que falar!',next:'i9'},
  r_extro:{bg:'sala',who:'Colega ao fundo',p:'?',t:'Haha! Já gostei dessa energia!',next:'i9'},
  r_graca:{bg:'sala',t:'A sala inteira ri. O professor esconde um sorriso.',next:'i9'},
  r_reserv:{bg:'sala',who:'Colega ao fundo',p:'?',t:'Misterioso... será que vai falar mais depois?',next:'i9'},
  i9:{bg:'sala',who:'Professor Almeida',p:'A',t:'Obrigado, {nome}. Pode sentar. Hoje vamos começar o projeto do semestre.',next:'i10'},
  i10:{bg:'sala',t:'{nome} procura uma carteira vazia. A primeira impressão já foi deixada. Agora começa a rotina na ETEC.',next:'fim'}
 }
};

// ===== Etapa 4: conversas dinâmicas por regras de personalidade (sem IA) =====
const Talk={
  VOZ:{seco:'seco',direto:'seco',sério:'seco',nerd:'seco',animado:'vivo','brincalhão':'vivo','palhaço':'vivo','dramático':'vivo',doce:'doce','irônico':'ironico','sarcástico':'ironico','melancólico':'calmo',sonolento:'calmo'},
  voz(c){return this.VOZ[c.personalidade.humor]||'seco'},
  TEMAS:[
   {id:'tec',t:'tecnologia',kw:['código','program','circuito','robô','tecnolog','eletr','automa']},
   {id:'jogo',t:'jogos',kw:['jogo','games','stream','competi']},
   {id:'mus',t:'música',kw:['música','banda','guitarra','violão','baixo','beat','rock','cantar']},
   {id:'esp',t:'esportes',kw:['esporte','futebol','handebol','judô','academia','skate','correr','bola']},
   {id:'com',t:'comida',kw:['pizza','doce','churrasco','café','chá','lanche','bolo','milk','sorvete','cozinhar']},
   {id:'est',t:'estudos',kw:['estudar','ciência','experiment','laborat','xadrez','lógica','artigo']},
   {id:'liv',t:'leitura',kw:['ler','poesia','livros','contos','escrever','quadrinh','mangá']},
   {id:'ani',t:'animes e séries',kw:['anime','séries','filmes','cosplay','mangá','ficção']},
   {id:'art',t:'desenho e arte',kw:['desenh','grafite','arte','fotograf','caligrafia']},
   {id:'fes',t:'festas e eventos',kw:['festa','evento','dançar','dança','funk','pagode','redes']},
   {id:'nat',t:'plantas e animais',kw:['planta','gato','jardin','natureza']},
   {id:'mot',t:'motos e mecânica',kw:['moto','mecânica','consertar','carro','oficina']},
   {id:'fut',t:'planos de futuro',kw:['faculdade','negócio','finanças','empreend','invest','networking','estágio']}],
  TONS:{suave:'Comentar com calma sobre {t}',brincalhao:'Fazer uma brincadeira sobre {t}',direto:'Puxar assunto direto sobre {t}',convite:'Convidar para fazer algo ligado a {t}'},
  FALAS:{
   seco:{abre:['Hm. Oi, {nome}.','Pois não?','Você de novo. Fala.'],bom:['Interessante. Continue.','Isso... foi bom de ouvir.','Gostei de {t}. Raro isso.'],neutro:['Certo.','Hum. Ok.'],ruim:['Prefiro não falar de {t}.','Isso foi desnecessário.','Sério? Não.']},
   vivo:{abre:['Ei, {nome}! Chegou na hora!','Opa! Tava pensando em você!','Aí sim, gente boa!'],bom:['Haha, adorei! Fala mais de {t}!','Olha só, tá me conquistando!','Isso! É disso que eu tô falando!'],neutro:['Haha, ok!','Ah, legal... acho.'],ruim:['Eita, {t} não é comigo...','Ih, clima pesou.','Não curti essa, vai.']},
   doce:{abre:['Oi, {nome}... que bom te ver.','Ah, olá! Tudo bem?','Oi... você veio mesmo.'],bom:['Que lindo... eu adoro {t}.','Obrigada(o) por lembrar disso...','Você me deixou feliz agora.'],neutro:['Ah... entendi.','Hum, tá bom.'],ruim:['Ah... prefiro outro assunto.','Isso me deixou sem jeito...','Desculpa, mas... não.']},
   ironico:{abre:['Olha quem apareceu, {nome}.','Já sentiu minha falta?','Diga, surpreenda-me.'],bom:['Hm. Não foi ruim. Foi até bom.','Pelo menos você tem gosto sobre {t}.','Ok, você ganhou um ponto.'],neutro:['Que... original.','Tá. E?'],ruim:['Sério que você disse isso?','Fascinante. Mentira.','{t}? Vou fingir que não ouvi.']},
   calmo:{abre:['Ah... oi, {nome}.','Senta aí, se quiser.','Oi. Tava só pensando na vida.'],bom:['É bom falar de {t} com você.','Faz tempo que não conversava assim.','Isso aqui me acalmou.'],neutro:['Uhum.','Pode ser.'],ruim:['Hoje não tô a fim de {t}.','Melhor mudar de assunto.','Isso cansou.']}
  },
  c:null,s:null,rodada:0,MAX:3,saldo:0,
  pick(a){return a[Math.floor(Math.random()*a.length)]},
  txt(t,tema){return t.replace(/\{nome\}/g,this.s.nome).replace(/\{t\}/g,tema?tema.t:'isso')},
  // Reação oculta ao jogador: depende de gostos, desgostos, personalidade, tom, estágio e repetição.
  pontos(c,tema,tom,r){
    const p=c.personalidade,gos=[...c.gostos,...c.hobbies,c.materiaFavorita].join(' ').toLowerCase(),des=c.desgostos.join(' ').toLowerCase(),v=this.voz(c);
    let sc=(tema.kw.some(k=>gos.includes(k))?3:0)-(tema.kw.some(k=>des.includes(k))?3:0);
    if(tom==='suave')sc+=(p.timidez>=6?2:0)-(p.sociabilidade>=9?1:0);
    if(tom==='brincalhao')sc+=v==='vivo'?2:v==='ironico'?1:-1;
    if(tom==='direto')sc+=(p.timidez>=7?-3:0)+(p.sociabilidade>=8?1:0)+(v==='seco'?1:0);
    if(tom==='convite')sc+=r.v<30?-2:((p.sociabilidade>=7?2:0)-(p.timidez>=7?2:0)+1);
    if(r.usados.slice(-4).includes(tema.id))sc-=2;
    return sc;
  },
  delta(sc){return sc>=5?7:sc>=3?4:sc>=1?2:sc===0?0:sc>=-2?-2:-5},
  start(c,s){
    this.c=c;this.s=s;this.rodada=0;this.saldo=0;Visual.talk(c);
    const r=Rel.get(s,c);r.conversas++;
    $('sc-skip').disabled=true;$('sc-ex').innerHTML='';$('sc-talk').style.display='block';$('sc-who').innerHTML='';$('sc-places').style.display='none';
    $('tk-name').textContent=`${c.nome} — ${c.curso}, ${c.serie}º ${c.turma}`;
    this.bar();
    const v=this.FALAS[this.voz(c)];
    this.say(this.txt(this.pick(v.abre))+(r.v>=60?` (${c.genero==='M'?'Ele':'Ela'} sorri ao ver você.)`:''));
    this.ativo=true;
    const rum=Rumors.pendente(s,c);
    if(rum)this.reacao(rum);else this.opcoes();
  },
  reacao(b){
    const c=this.c,s=this.s,X=Characters.get(b.alvo).nome.split(' ')[0],ciu=c.personalidade.ciume,r=Rel.get(s,c);
    b.reagiu[c.id]=true;Rumors.ouvir(s,b);
    const box=$('tk-opts');box.innerHTML='';
    if(r.v<20||ciu<=3){this.say(ciu<=3?`Ouvi uns comentários sobre você e ${X}, mas cada um na sua, né?`:`Ouvi algo sobre você e ${X}. Nem sei por que me contaram.`);this.opcoes();return}
    const alto=ciu>=7;Rel.add(s,c,alto?-6:-3);Rep.conf(s,alto?-2:-1);this.bar();
    this.say(`${Rumors.texto(s,b)}... Isso é verdade?`);UI.toast(`${alto?'-6':'-3'} ${c.nome.split(' ')[0]}`);
    this.btn('Explicar o que houve',()=>{
      const v=b.tipo==='distorcido'?4:b.tipo==='saida'?2:1;Rel.add(s,c,v);if(b.tipo==="distorcido")Rep.conf(s,2);
      this.bar();this.say(b.tipo==='distorcido'?'Ah... era só isso? Desculpa ter pensado errado.':b.tipo==='saida'?'Entendi, não é bem assim. Mas fica comigo esse assunto.':'Ao menos você foi sincero(a). Dói, mas eu respeito.');this.opcoes()});
    this.btn('Ignorar o assunto',()=>{if(alto){Rel.add(s,c,-2);this.bar()}this.say(alto?'Você nem vai responder? Ótimo.':'Tá... deixa pra lá.');this.opcoes()},'ghost');
  },
  say(l,mood='neutral'){if(this.c)Visual.talk(this.c,mood);Visual.line(l)},
  bar(){const r=Rel.get(this.s,this.c);$('tk-bar').style.width=r.v+'%';
    $('tk-stage').textContent=`${Rel.stage(r.v)} — ${r.v}/100`+(Rel.compat(this.s,this.c.id)?'':' (só amizade)')},
  opcoes(){
    const r=Rel.get(this.s,this.c),box=$('tk-opts');box.innerHTML='';
    const temas=[...this.TEMAS].sort(()=>Math.random()-.5).slice(0,3);
    temas.forEach(tema=>{
      const tom=this.pick(Object.keys(this.TONS));
      this.btn(this.TONS[tom].replace('{t}',tema.t),()=>this.responder(tema,tom));
    });
    if(this.s.capitulo===6&&!(this.s.festival&&this.s.festival.com)&&!r.convidado&&r.v>=20)this.btn('Convidar para o baile do Festival',()=>this.convite());
    if(this.s.capitulo>=7&&!this.s.finais[this.c.id])this.btn('Conversa final: encerrar a rota',()=>Finais.concluir(this.s,this.c));
    if(r.exclusiva&&!r.feita)this.btn('Perguntar sobre a vida de '+this.c.nome.split(' ')[0],()=>this.exclusiva());
    this.btn('Se despedir',()=>this.fim(),'ghost');
  },
  btn(t,f,cls){const b=document.createElement('button');b.className='btn '+(cls||'');b.textContent=t;b.onclick=f;$('tk-opts').appendChild(b)},
  responder(tema,tom){
    const c=this.c,s=this.s,r=Rel.get(s,c),sc=this.pontos(c,tema,tom,r),d0=this.delta(sc),d=d0>0?Math.max(0,d0+Rep.mod(c,s)):d0;
    Rep.pop(s,d>=4?1:d<0?-1:0);
    r.usados.push(tema.id);
    r.streak=d>=4?r.streak+1:0;
    if(r.streak>=2&&!r.exclusiva&&r.v>=40){r.exclusiva=true;UI.toast('Uma conversa exclusiva foi desbloqueada')}
    this.aplicar(d,this.FALAS[this.voz(c)][d>0?'bom':d===0?'neutro':'ruim'],tema);
  },
  exclusiva(){
    const r=Rel.get(this.s,this.c);r.feita=true;
    this.aplicar(8,[`${this.c.historia} (${this.c.genero==='M'?'Ele':'Ela'} só conta isso para quem confia.)`],null);
  },
  aplicar(d,pool,tema){
    const res=Rel.add(this.s,this.c,d);this.saldo+=res.real;
    let l=this.txt(this.pick(pool),tema);
    if(d>=4&&Math.random()<.4)l+=` "${this.c.fraseCaracteristica}"`;
    if(res.capado)l+=' (Vocês são amigos, e a amizade é o limite aqui.)';
    this.say(l,d>=8?'shy':d>0?'happy':d<=-5?'angry':d<0?'sad':'neutral');this.bar();
    UI.toast(`${res.real>0?'+':''}${res.real} ${this.c.nome.split(' ')[0]}`);
    Save.write(this.s);
    if(++this.rodada>=this.MAX){$('tk-opts').innerHTML='';this.btn('Encerrar conversa',()=>this.fim())}else this.opcoes();
  },
  apresentar(){
    const c=this.c,s=this.s,r=Rel.get(s,c);
    if(r.v<50||r.apres||!c.relacoes.amigos.length)return '';
    r.apres=true;const f=Characters.get(c.relacoes.amigos[0]);Rel.add(s,f,5);UI.toast('Novo contato: '+f.nome.split(' ')[0]);
    return ` ${c.nome.split(' ')[0]} apresenta você a ${f.nome.split(' ')[0]}.`;
  },
  fim(){
    if(!this.ativo)return;this.ativo=false;
    $('sc-talk').style.display='none';
    $('sc-skip').disabled=false;
    Rumors.nasceu(this.s,this.c,School.local);
    Especiais.liberar(this.s,this.c);
    const ap=this.apresentar();
    const n=this.c.nome.split(' ')[0],t=this.saldo>0?'saiu melhor do que começou':this.saldo<0?'terminou meio estranha':'foi neutra';
    School.showBlock();$('sc-msg').textContent=`A conversa com ${n} ${t}.${ap}`;
    $('sc-skip').textContent=School.s.escola.pos+1<School.s.escola.blocos.length?'Continuar':'Encerrar o dia';
    Save.write(this.s);
  }
};

Object.assign(Talk,{
  convite(){
    const c=this.c,s=this.s,r=Rel.get(s,c),n=c.nome.split(' ')[0];r.convidado=true;
    if(r.v>=60&&Rel.compat(s,c.id)){Rel.add(s,c,10);s.festival={com:c.id,tipo:'romantico'};this.aplicarFim(`${n} aceita, com um sorriso que diz mais que palavras. Vocês vão juntos ao baile.`)}
    else if(r.v>=40){Rel.add(s,c,4);s.festival={com:c.id,tipo:'amigos'};this.aplicarFim(`${n} aceita: "Vamos como amigos, combinado?"`)}
    else{Rel.add(s,c,-4);(s.rejeicoes=s.rejeicoes||[]).push({id:c.id,dia:s.escola.dia});this.aplicarFim(`${n} recusa com educação. Dói um pouco, mas o Festival continua e há outras pessoas para conhecer.`)}
  },
  aplicarFim(l){this.say(l);this.bar();Save.write(this.s);$('tk-opts').innerHTML='';this.btn('Continuar',()=>this.fim())},
  // Evento especial: cenário exclusivo, resultado oculto e decidido pela personalidade
  evento(c,s,ev){
    this.c=c;this.s=s;this.ativo=true;this.saldo=0;this.rodada=0;Visual.talk(c);
    Rel.get(s,c).conversas++;
    $('sc-skip').disabled=true;$('sc-ex').innerHTML='';$('sc-talk').style.display='block';$('sc-who').innerHTML='';$('sc-places').style.display='none';$('sc-ex').innerHTML='';
    Scenarios.exclusivo(c.id,1,ev.cen);$('tk-name').textContent=`${ev.nome} — ${c.nome}`;this.bar();
    this.say(`Em ${ev.cen}, ${c.nome.split(' ')[0]} chama você para participar de "${ev.nome}". ${this.txt(this.pick(this.FALAS[this.voz(c)].abre))}`);
    const r=Rel.get(s,c),gos=[...c.gostos,...c.hobbies].join(' ').toLowerCase();
    const tema=this.TEMAS.find(t=>t.kw.some(k=>gos.includes(k)))||this.TEMAS[0];
    const box=$('tk-opts');box.innerHTML='';
    [['suave','Ficar ao lado, com calma'],['brincalhao','Transformar tudo numa brincadeira'],['direto','Assumir a frente com firmeza']].forEach(([tom,t])=>this.btn(t,()=>{
      const d=this.delta(this.pontos(c,tema,tom,r)),g=d>0?10:d===0?3:-4;
      s.espec.feitos[ev.id]={dia:s.escola.dia,res:g};
      if(!s.cenarios.some(x=>x.c===c.id&&x.n===1))s.cenarios.push({c:c.id,n:1,nome:ev.cen});
      Rep.pop(s,g>0?2:0);this.aplicar2(g,ev);
    }));
  },
  aplicar2(g,ev){
    const res=Rel.add(this.s,this.c,g);this.saldo+=res.real;this.bar();UI.toast(`${res.real>0?'+':''}${res.real} ${this.c.nome.split(' ')[0]}`);
    this.say(this.txt(this.pick(this.FALAS[this.voz(this.c)][g>5?'bom':g>0?'neutro':'ruim']))+` Novo cenário exclusivo: ${ev.cen}.`,g>5?'happy':g<0?'sad':'surprised');
    Save.write(this.s);$('tk-opts').innerHTML='';this.btn('Continuar',()=>this.fim());
  }
});
