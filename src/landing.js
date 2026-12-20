(() => {
  const $ = (s, r=document) => r.querySelector(s);
  const modal = $('#iaraDemoModal');
  const chat = $('#demoChat');
  const progress = $('#demoProgress');
  const steps = [
    ['client','Olá, tem horário com Matheus amanhã?'],
    ['bot','Tenho sim. Qual horário seria melhor para você?'],
    ['client','10:00'],
    ['bot','Perfeito! Qual seu nome?'],
    ['client','Isaque'],
    ['bot','Prontinho! Seu corte com Matheus ficou agendado para amanhã às 10:00. ✅']
  ];
  let timers=[];
  function close(){ modal?.classList.add('hidden'); timers.forEach(clearTimeout); timers=[]; if(chat)chat.innerHTML=''; if(progress)progress.style.width='0%' }
  function open(){ if(!modal||!chat)return; close(); modal.classList.remove('hidden'); steps.forEach((step,i)=>{timers.push(setTimeout(()=>{const p=document.createElement('p');p.className=`demo-msg ${step[0]}`;p.textContent=step[1];chat.appendChild(p);chat.scrollTop=chat.scrollHeight;if(progress)progress.style.width=`${((i+1)/steps.length)*100}%`}, i*2800))}) }
  $('#openIaraDemo')?.addEventListener('click',open);
  document.querySelectorAll('[data-close-iara-demo]').forEach(x=>x.addEventListener('click',close));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
})();