// Etapa 4: afinidade 0-100, estágios e compatibilidade romântica (aplicada na lógica).
const Rel={
  ESTAGIOS:[[95,'Relacionamento'],[80,'Apaixonado'],[60,'Interesse romântico'],[40,'Amizade'],[20,'Conhecidos'],[0,'Desinteresse']],
  CAP_AMIGO:59, // sem rota romântica: nunca passa de amizade
  stage(v){return this.ESTAGIOS.find(e=>v>=e[0])[1]},
  compat(s,id){return Characters.canRomance(s.genero,id)},
  // Primeira impressão (Etapa 1) define a afinidade inicial de cada pessoa.
  inicial(imp,c){
    const p=c.personalidade;let v=12;
    if(imp==='timida')v+=p.timidez>=6?5:-1;
    if(imp==='confiante')v+=p.estudo>=7||p.sociabilidade>=8?4:0;
    if(imp==='extrovertida')v+=p.sociabilidade>=7?5:(p.timidez>=7?-4:0);
    if(imp==='engracada')v+=['vivo','ironico'].includes(Talk.voz(c))?5:0;
    if(imp==='reservada')v+=p.timidez>=6?3:-2;
    return Math.max(0,Math.min(100,v));
  },
  get(s,c){
    s.rel=s.rel||{};
    if(!s.rel[c.id])s.rel[c.id]={v:this.inicial((s.flags||{}).imp,c),usados:[],streak:0,exclusiva:false,feita:false,conversas:0};
    return s.rel[c.id];
  },
  add(s,c,d){
    const r=this.get(s,c),max=this.compat(s,c.id)?100:this.CAP_AMIGO;
    const novo=Math.max(0,Math.min(max,r.v+d)),real=novo-r.v;r.v=novo;
    return{real,capado:d>0&&r.v>=max&&max<100};
  }
};
