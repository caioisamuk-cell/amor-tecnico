// Etapa 7: tela de finais, gerenciamento de progresso (exportar/importar/apagar) e histórico.
$('en-ok').onclick=()=>{UI.show('school');School.showBlock()};
$('sc-finais').onclick=()=>{$('finais-body').innerHTML=Finais.galeria(School.s);$('finais').classList.add('on')};
$('finais-close').onclick=()=>$('finais').classList.remove('on');
function abrirGerenciar(){
  const s=Save.load();
  $('mg-info').textContent=s?Save.resumo(s):'Nenhum progresso salvo neste navegador.';
  $('mg-export').disabled=!s;$('mg-erase').disabled=!s;
  $('mg-err').textContent='';$('manage').classList.add('on');
}
$('btn-manage').onclick=abrirGerenciar;
$('mg-close').onclick=()=>{$('manage').classList.remove('on');UI.title()};
$('mg-export').onclick=()=>{
  const s=Save.load();if(!s)return;
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([Save.exportar(s)],{type:'application/json'}));
  a.download='amor-tecnico-save.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500);
};
$('mg-import').onchange=e=>{
  const f=e.target.files[0];if(!f)return;if(Save.exists()&&!confirm('Substituir o progresso atual pelo arquivo importado?')){e.target.value='';return}
  const r=new FileReader();
  r.onload=()=>{const res=Save.importar(String(r.result));
    if(res.ok){UI.toast('Progresso importado');abrirGerenciar()}else $('mg-err').textContent=res.erro};
  r.readAsText(f);e.target.value='';
};
$('mg-erase').onclick=()=>{$('manage').classList.remove('on');$('confirm').classList.add('on')};
