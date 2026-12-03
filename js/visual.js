// Camada visual independente: imagens opcionais, sem alterar o progresso.
const Visual={
 sprite(el,id,name,mood='neutral'){
  el.replaceChildren();el.classList.add('show');
  const img=document.createElement('img');img.alt='';img.className='vn-sprite';
  const fallback=document.createElement('span');fallback.className='vn-placeholder';fallback.textContent=name;el.append(img,fallback);
  const base=`assets/characters/${id}.png`;const paths=mood==='neutral'?[base]:[`assets/characters/${id}_${mood}.png`,base];let i=0;
  img.onload=()=>{img.hidden=false;fallback.hidden=true};img.onerror=()=>{if(++i<paths.length)img.src=paths[i];else{img.hidden=true;fallback.hidden=false}};img.hidden=true;img.src=paths[0];
 },
 intro(n){const el=$('portrait');if(!n.p){el.replaceChildren();el.classList.remove('show');return}el.replaceChildren();el.classList.add('show');const label=document.createElement('span');label.className='vn-placeholder';label.textContent=n.who||'Colega';el.append(label)},
 talk(c,mood='neutral'){ $('screen-school').classList.add('vn-talking');const el=$('school-portrait');if(el.dataset.character===c.id&&el.dataset.mood===mood&&el.childElementCount)return;el.dataset.character=c.id;el.dataset.mood=mood;this.sprite(el,c.id,c.nome,mood)},
 clear(){ $('screen-school').classList.remove('vn-talking');$('school-portrait').replaceChildren(); },
 line(txt){const el=$('tk-line');el.textContent=txt;el.classList.remove('vn-line');void el.offsetWidth;el.classList.add('vn-line')}
};
