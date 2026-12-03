const $=id=>document.getElementById(id);
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const UI={
  show(name){
    if(name!=='school')Visual.clear();
    if(name!=='game'){clearInterval(Game.typing);Game.busy=false;}
    document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
    $('screen-'+name).classList.add('active');
  },
  toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('on');clearTimeout(this.tt);this.tt=setTimeout(()=>t.classList.remove('on'),1800)},
  title(){
    Scenarios.set('fim');Scenarios.light('09:30');
    $('btn-continue').disabled=!Save.exists();
    $('btn-erase').disabled=!Save.exists();
    if(typeof Talk!=='undefined')Talk.ativo=false;this.show('title');
  }
};
$('btn-new').onclick=()=>{if(!Save.exists()||confirm('Iniciar um novo jogo substituirá o progresso atual. Continuar?'))UI.show('setup')};
$('btn-back').onclick=()=>UI.title();
$('btn-continue').onclick=()=>{
  const s=Save.load();
  if(!s){UI.toast('Nenhum jogo salvo');return UI.title()}
  if(s.concluido){Game.state=s;School.start(s)}else Game.start(s);
};
$('btn-erase').onclick=()=>$('confirm').classList.add('on');
$('c-no').onclick=()=>$('confirm').classList.remove('on');
$('c-yes').onclick=()=>{Save.clear();$('confirm').classList.remove('on');UI.title();UI.toast('Progresso apagado')};
$('setup-form').onsubmit=e=>{
  e.preventDefault();
  const f=e.target,name=$('inp-name').value.trim().replace(/[<>]/g,'');
  if(name.length<2)return $('setup-err').textContent='Digite um nome com pelo menos 2 letras.';
  if(!f.gender.value||!f.shift.value)return $('setup-err').textContent='Escolha o gênero e o turno.';
  $('setup-err').textContent='';
  Game.start(Game.newState(name,f.gender.value,f.shift.value));
};
$('btn-replay').onclick=()=>{if(confirm('Rever a introdução reinicia o progresso. Continuar?'))Game.start(Game.newState(Game.state.nome,Game.state.genero,Game.state.turno))};
$('btn-menu').onclick=()=>UI.title();
$('dialog').onclick=()=>Game.advance();
document.addEventListener('keydown',e=>{
  if((e.key===' '||e.key==='Enter')&&$('screen-game').classList.contains('active')&&document.activeElement.tagName!=='BUTTON'){e.preventDefault();Game.advance()}
});
UI.title();
