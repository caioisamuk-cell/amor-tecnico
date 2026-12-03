// Salvamento em localStorage + exportar/importar + migração de saves antigos.
const Save={
  KEY:'amor-tecnico-save-v1',
  VERSAO:2,
  exists(){try{return !!localStorage.getItem(this.KEY)}catch(e){return false}},
  migrar(s){
    if(!s||typeof s!=='object')return null;
    s.rel=s.rel||{};s.flags=s.flags||{};s.historico=s.historico||[];s.finais=s.finais||{};
    s.capitulo=s.capitulo||1;s.v=this.VERSAO;
    return s;
  },
  valido(s){
    if(!s||typeof s.nome!=='string'||!s.nome.trim()||s.nome.length>16||!['M','F'].includes(s.genero)||!['manha','tarde','noite'].includes(s.turno))return false;
    if(!Number.isInteger(s.capitulo)||s.capitulo<1||s.capitulo>7||!Array.isArray(s.historico)||!s.flags||typeof s.flags!=='object')return false;
    if(!s.rel||typeof s.rel!=='object'||Array.isArray(s.rel)||!Object.values(s.rel).every(r=>r&&Number.isFinite(r.v)&&r.v>=0&&r.v<=100&&Array.isArray(r.usados)))return false;
    if(!s.concluido&&(!Object.hasOwn(Intro.nodes,s.no)))return false;
    if(s.escola){const e=s.escola;if(!Number.isInteger(e.dia)||e.dia<1||!Array.isArray(e.blocos)||!e.blocos.every(x=>Number.isInteger(x)&&x>=0&&x<6)||!Number.isInteger(e.pos)||e.pos<0||!Array.isArray(e.log)||!e.encontros||typeof e.encontros!=='object'||e.pos>e.blocos.length)return false;}
    if(s.social&&(!['boatos','ouvidos','mural','eventos'].every(k=>Array.isArray(s.social[k]))||!['popularidade','confianca'].every(k=>Number.isFinite(s.social[k]))))return false;
    if(s.espec&& !['feitos','janela','perdidos'].every(k=>s.espec[k]&&typeof s.espec[k]==='object'))return false;
    if(s.cenarios&&(!Array.isArray(s.cenarios)||!s.cenarios.every(x=>x&&Characters.get(x.c)&&[1,2].includes(x.n))))return false;
    return true;
  },
  load(){try{const r=localStorage.getItem(this.KEY);const s=r?this.migrar(JSON.parse(r)):null;return this.valido(s)?s:null}catch(e){return null}},
  write(s){try{localStorage.setItem(this.KEY,JSON.stringify(s));return true}catch(e){return false}},
  clear(){try{localStorage.removeItem(this.KEY)}catch(e){}},
  resumo(s){
    const g=s.genero==='M'?'masculino':'feminino',t={manha:'manhã',tarde:'tarde',noite:'noite'}[s.turno];
    const f=Object.keys(s.finais||{}).length,dia=s.escola?s.escola.dia:0;
    return `${s.nome} (${g}, turno da ${t}) — Capítulo ${s.capitulo||1}, ${dia?'dia '+dia:'introdução'}, ${Object.keys(s.rel).length} pessoas conhecidas, ${f} final(is) alcançado(s).`;
  },
  exportar(s){return JSON.stringify(s,null,1)},
  importar(txt){
    let o;try{o=this.migrar(JSON.parse(txt))}catch(e){return{ok:false,erro:'O arquivo não é um JSON válido.'}}
    if(!this.valido(o))return{ok:false,erro:'O arquivo não parece ser um save do AMOR TÉCNICO.'};
    return this.write(o)?{ok:true}:{ok:false,erro:'Não foi possível gravar no navegador.'};
  }
};
