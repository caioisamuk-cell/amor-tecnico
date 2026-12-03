// Etapa 3: tempo, locais e disponibilidade. Lógica pura (sem DOM).
const Schedule={
  DIAS:['Segunda','Terça','Quarta','Quinta','Sexta'],
  ABREV:['seg','ter','qua','qui','sex'],
  BLOCOS:[
    {id:'m_cedo',h:'06:30',turno:'manha',nome:'Antes da aula (manhã)'},
    {id:'m_int',h:'09:30',turno:'manha',nome:'Intervalo da manhã'},
    {id:'t_cedo',h:'12:15',turno:'tarde',nome:'Antes da aula (tarde)'},
    {id:'t_int',h:'15:30',turno:'tarde',nome:'Intervalo da tarde'},
    {id:'n_cedo',h:'18:30',turno:'noite',nome:'Antes da aula (noite)'},
    {id:'n_int',h:'21:00',turno:'noite',nome:'Intervalo da noite'}],
  LOCAIS:{entrada:'Entrada da escola',corredor:'Corredores',patio:'Pátio',cantina:'Cantina',biblioteca:'Biblioteca',
    lab:'Laboratório de informática',labquim:'Laboratório de química',quadra:'Quadra esportiva',terraco:'Terraço',
    oficina:'Oficinas',estudio:'Estúdio musical',horta:'Horta escolar'},
  // texto livre da ficha -> id de local (null = fora da escola)
  loc(t){
    const r=[[/est[aá]gio/i,null],[/nenhuma/i,'__int'],[/horta/i,'horta'],[/qu[ií]mica|inicia[cç][aã]o/i,'labquim'],
      [/inform[aá]tica|programa|torneio/i,'lab'],[/oficina|rob[oó]tica|eletr|automa/i,'oficina'],
      [/quadra|handebol|futsal|dojo/i,'quadra'],[/biblioteca|leitura|mang[aá]/i,'biblioteca'],
      [/terra[cç]o/i,'terraco'],[/banda|est[uú]dio|dj/i,'estudio'],[/cantina|cooperativa/i,'cantina'],
      [/corredor|gr[eê]mio|fotografia/i,'corredor'],[/entrada/i,'entrada'],[/monitoria|plant[aã]o|debate|comiss/i,'patio']];
    for(const [re,id] of r)if(re.test(t))return id;
    return 'patio';
  },
  min(h){const [a,b]=h.split(':').map(Number);return a*60+b},
  semana(dia){return Math.floor((dia-1)/5)+1},
  wd(dia){return (dia-1)%5},
  noDia(dias,wd){
    const a=this.ABREV,d=dias.toLowerCase();
    if(/^\w{3}-\w{3}$/.test(d)){const [x,y]=d.split('-');return wd>=a.indexOf(x)&&wd<=a.indexOf(y)}
    return d.split(',').includes(a[wd]);
  },
  indiceInt(turno){return {manha:1,tarde:3,noite:5}[turno]},
  // onde o personagem está num bloco (null = ausente)
  onde(c,bi,dia){
    const b=this.BLOCOS[bi];if(!b||b.turno!==c.turno)return null;
    const r=c.rotina,wd=this.wd(dia);
    const intLoc=this.loc(r.intervalo);
    if(b.id.endsWith('cedo'))
      return this.min(r.chegada)<=this.min(b.h)+15?intLoc:null; // só quem chega cedo
    if(this.noDia(r.dias,wd)){const l=this.loc(r.atividade);return l==='__int'?intLoc:l}
    return intLoc;
  },
  presentes(bi,dia,local){
    return Characters.all.map(c=>({c,loc:this.onde(c,bi,dia)})).filter(x=>x.loc&&(!local||x.loc===local));
  },
  // blocos acessíveis hoje conforme o plano do jogador
  blocosDoPlano(turno,plano){
    const i=this.indiceInt(turno);
    const l={normal:[i],cedo:[i-1,i],tarde:[i,i+1,i+2]}[plano]||[i];
    return l.filter(x=>x>=0&&x<this.BLOCOS.length);
  },
  planosDisponiveis(turno,dia,cap){
    const p=['normal','cedo'];
    if((cap||0)>=3&&this.indiceInt(turno)<5)p.push('tarde'); // Capítulo 3 libera
    return p;
  },
  podeTrocar(s){return (s.capitulo||1)>=3&&s.escola.trocaSemana!==this.semana(s.escola.dia)},
  pista(s){
    const vistos=s.escola.encontros;
    const nao=Characters.all.filter(c=>!vistos[c.id]);if(!nao.length)return '';
    const c=nao[(s.escola.dia*7)%nao.length],cedo=this.min(c.rotina.chegada)<=this.min(this.BLOCOS[this.indiceInt(c.turno)-1].h)+15;
    const l=this.LOCAIS[this.loc(c.rotina.intervalo)]||'escola';
    return `Dizem que alguém do turno da ${{manha:'manhã',tarde:'tarde',noite:'noite'}[c.turno]} costuma ficar por ${l}${cedo?' e chega bem cedo':''}.`;
  }
};
