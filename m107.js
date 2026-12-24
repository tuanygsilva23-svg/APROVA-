
(()=>{
 const order=['Meu Dia','Planejamento','Meu edital','Meus concursos','Legislações','Revisões','Questões','Caderno de erros','Desempenho','Dashboard','Metas e configurações'];
 const scale='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M7 21h10M3 7h18M5 7l-3 7h6L5 7M19 7l-3 7h6l-3-7M2 14q3 5 6 0M16 14q3 5 6 0"/></svg>';
 const chart='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3" y="13" width="4" height="8" rx="1"/><rect x="10" y="8" width="4" height="13" rx="1"/><rect x="17" y="3" width="4" height="18" rx="1"/></svg>';
 function polish(){const nav=document.getElementById('nav');if(!nav)return;const buttons=[...nav.querySelectorAll(':scope > button')];const label=b=>b.id==='libNav182'?'Legislações':(b.title||b.querySelector('.navtext')?.textContent||b.textContent).trim();const sorted=order.map(n=>buttons.find(b=>label(b)===n)).filter(Boolean);for(const b of sorted)nav.append(b);for(const b of sorted){const n=label(b);if(n==='Legislações'){b.title=n;b.innerHTML='<span class="navicon nav1840icon">'+scale+'</span><span class="navtext">Legislações</span>';}if(n==='Desempenho'){const el=b.querySelector('.navicon');if(el){el.classList.add('nav1840icon');el.innerHTML=chart;}}}}
 const prior=flow21.current("render");flow21.use("render","108-1361",function(){const result=prior.apply(this,arguments);polish();return result});polish();
})();
