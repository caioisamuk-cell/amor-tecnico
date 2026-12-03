// Cada cenário tenta carregar assets/backgrounds/<id>.jpg; se não existir, usa o gradiente.
const Scenarios={
  rua:{nome:'Rua da ETEC',g:'linear-gradient(#7fb3e6,#e9d8c4 60%,#7a8a7a)'},
  entrada:{nome:'Entrada da escola',g:'linear-gradient(#8fc3f0,#f4c7d6 55%,#5d6b8a)'},
  corredor:{nome:'Corredor',g:'linear-gradient(#cfd8e8,#9aa7c4 50%,#5c6688)'},
  sala:{nome:'Sala de aula',g:'linear-gradient(#e8e1c8,#b9c7a5 55%,#6d7f62)'},
  patio:{nome:'Pátio',g:'linear-gradient(#9fd0f5,#cfe3b0 55%,#6e8f6a)'},
  cantina:{nome:'Cantina',g:'linear-gradient(#f6d9a8,#e8a96b 55%,#7a4e3a)'},
  biblioteca:{nome:'Biblioteca',g:'linear-gradient(#d9c7a0,#a08460 55%,#4e3b2a)'},
  lab:{nome:'Laboratório de informática',g:'linear-gradient(#9ad6d1,#4b6fa8 55%,#1d2a52)'},
  labquim:{nome:'Laboratório de química',g:'linear-gradient(#d3f0e0,#7fc7a8 55%,#2f6a58)'},
  quadra:{nome:'Quadra esportiva',g:'linear-gradient(#bde0ff,#e7a35a 55%,#a4552e)'},
  terraco:{nome:'Terraço',g:'linear-gradient(#f4a6c0,#ffd9a8 50%,#5a5aa8)'},
  oficina:{nome:'Oficinas',g:'linear-gradient(#c9ccd6,#8a8f9f 55%,#3d4252)'},
  estudio:{nome:'Estúdio musical',g:'linear-gradient(#b99be0,#6a4aa8 55%,#241a48)'},
  horta:{nome:'Horta escolar',g:'linear-gradient(#cdeaa8,#7fb86a 55%,#3d6a3a)'},
  fim:{nome:'ETEC de Guarulhos',g:'linear-gradient(#f6b6c9,#8f7fd1 60%,#2a2656)'},
  festival:{nome:'Festival escolar',g:'linear-gradient(#ff9ac1,#ffd36e 45%,#4b2a7a)'},
  // Iluminação independente do progresso e dos sprites.
  light(h){
    const times=['06:30','09:30','12:15','15:30','18:30','21:00'];
    const i=times.indexOf(h);
    document.getElementById('bg').dataset.light=i<0?'day':String(i);
    document.getElementById('veil').className='veil';
  },
  // cenário exclusivo de um pretendente: assets/exclusive-scenes/<id>_<n>.jpg
  exclusivo(id,n,nome){
    let h=0;for(const ch of id+n)h=(h*31+ch.charCodeAt(0))%360;
    document.getElementById('bg').style.backgroundImage=`url("assets/exclusive-scenes/${id}_${n}.jpg"),linear-gradient(hsl(${h},60%,72%),hsl(${(h+50)%360},45%,32%))`;
    document.getElementById('hud-place').textContent=nome;
  },
  set(id){
    const s=this[id]||this.entrada;
    document.getElementById('bg').style.backgroundImage=`url("assets/backgrounds/${id}.jpg"),${s.g}`;
    document.getElementById('hud-place').textContent=s.nome;
  }
};
