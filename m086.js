
function short182(v){return String(v||'').replace('Administração Financeira e Orçamentária','AFO').replace('Administração ','Adm. ').replace('Direito ','D. ')}
function key182(v){const id21=lawIdentity21(v);if(id21)return id21;let a=norm34(v);if(/^(crfb|crfb 1988|cf 1988|constituicao federal|constituicao da republica)\b/.test(a))return "cf";if(/^(constituicao federal|constituicao da republica|cf)( |$)/.test(a))return 'cf';if(/lei maria da penha/.test(a))return 'lei:11340:06';if(/lei de responsabilidade fiscal|\blrf\b/.test(a))return 'lc:101:00';let r=a.match(/^(?:resolucao|res)\s+(?:(.*?)\s+)?(?:n\s+|no\s+)?(\d+)\s+(\d{2,4})(?: |$)/);if(r){let org=(r[1]||'').replace(/\b(?:n|no)$/, '').trim();return 'resolucao:'+r[2]+':'+r[3].slice(-2)+(org?':'+org:'')}let raw=String(v||'').replace(/\b(lei complementar|lc|lei|decreto|instrucao normativa|in|portaria)\s+(?:n[º°o.]?\s*)?/i,'$1 ');return laws34(raw)[0]||laws34(v)[0]||''}
function art182(v){return String(v||'').match(/^art(?:igo)?\.?\s*(\d+)(?:[º°o])?(?:\s*[-–]\s*([A-Z])\b)?/i)?.slice(1).filter(Boolean).join('-').toUpperCase()||''}
function master182(){let m=new Map();for(let t of s.topics){if(t.contestId||t.library182||!art182(t.t)||!visible116(t))continue;let p=path52(t),k=p.map(key182).find(Boolean)||key182(t.group);if(!k&&kind115(t.d)==='const'&&p.some(x=>/^Título/i.test(x))&&!p.some(x=>/ADCT/i.test(x)))k='cf';if(!k||/:(estadual|municipal):$/.test(k))continue;if(!m.has(k))m.set(k,[]);m.get(k).push(t)}return m}
function library182(){return s.library182??={}}
function source182(k){return master182().get(k)||library182()[k]?.articles||[]}
async function add182(){let title=$('lawTitle182').value.trim(),k=key182(title);if(!k||/:(estadual|municipal):$/.test(k))return notify21('Informe tipo, número e ano. Para lei estadual ou municipal, acrescente a localidade após o ano.');if(master182().has(k))return notify21('Esta norma já está no Edital Mestre.');let raw=$('lawText182').value;if(/^%PDF|\/FlateDecode|\/ColorSpace/.test(raw))return notify21('Arquivo PDF não extraído.');let articles=[],seen=new Set();for(let r of parseLaw55(clean185(raw)).rows){let a=art182(r.name);if(!a||seen.has(a))continue;seen.add(a);articles.push({id:'lib182:'+k+':'+a,t:r.name,path52:[title,...r.path],done:false,reviews:[]})}if(!articles.length)return notify21('Nenhum artigo identificado. Use um artigo por linha.');let previous=library182()[k];if(previous){if(!await ask18('Atualizar estrutura da norma existente, preservando os artigos anteriores?'))return;let old=new Map(previous.articles.map(t=>[art182(t.t),t]));articles=articles.map(t=>({...old.get(art182(t.t)),...t,id:old.get(art182(t.t))?.id||t.id,done:old.get(art182(t.t))?.done||false,reviews:old.get(art182(t.t))?.reviews||[]}));articles.push(...previous.articles.filter(t=>!seen.has(art182(t.t))))}let contest=$('libContest186')?.value||'';library182()[k]={...previous,title,articles,contestIds:[...new Set([...(previous?.contestIds||[]),...(contest?[contest]:[])])]};persist16();expand186(false);document.getElementById("libDialog182")?.close();page=184;render()}
function showLib182(){let old=document.getElementById('libDialog182');if(old)old.remove();let d=dialog97('Biblioteca de Legislações',`<div class="lib182"><p>Acervo complementar — normas ausentes do Edital Mestre.</p><input id="lawTitle182" placeholder="Lei nº 11.340/2006" style="width:100%"><textarea id="lawText182" placeholder="Cole títulos, capítulos, seções e artigos, um por linha"></textarea><input type="file" accept=".pdf,.txt,application/pdf,text/plain" onchange="readLib183(this)"><button id="libSave183" onclick="add182()">Cadastrar norma</button><div id="libStatus183" role="status"></div><hr>${Object.entries(library182()).filter(([k])=>!master182().has(k)).map(([k,v])=>`<details><summary>${esc(v.title)} · ${v.articles.length} artigos</summary>${v.articles.map(t=>`<div>${esc(path52(t).slice(1).join(' › '))} · ${esc(t.t)}</div>`).join('')}</details>`).join('')||'Nenhuma norma complementar cadastrada.'}<hr><button onclick="expandAll182()">Detalhar legislações dos concursos</button></div>`);d.id='libDialog182'}
function resolutions28(text,c,master){
 let v=String(text||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
 let h=v.match(/^resolu(?:cao|coes)\s+(?:do\s+)?(?:([a-z]{2,15})\s+)?(?=(?:n[º°o.s]*\s*)?\d)/)
 if(!h)return null
 let org=h[1]||''
 if(['no','nos'].includes(org))org=''
 let body=v.slice(h[0].length),list=[],lib=s.library182||{}
 const keys=[...new Set([...Object.keys(lib),...master.keys()])]
 while(body){
 const m=body.match(/^(?:n[º°o.s]*\s*)?([0-9.]+)\s*[\/-]\s*(\d{4}|\d{2})\b/)
 if(!m)break
 let num=m[1].replace(/\./g,''),year=m[2],base='resolucao:'+num+':'+year.slice(-2)
 let matches=keys.filter(k=>(k===base||k.startsWith(base+':'))&&(master.get(k)?.length||lib[k]?.articles?.length))
 let key=org&&matches.includes(base+':'+org)?base+':'+org:''
 if(!key&&matches.length===1){
 let only=matches[0],scope=only.split(':')[3],owners=lib[only]?.contestIds||[]
 let ownerNames=(s.contests||[]).filter(x=>owners.includes(x.id)).map(x=>norm34(x.org||x.name))
 let target=org||norm34(c?.org||c?.name||'')
 if(scope){if(!target||target===scope)key=only}
 else if((!owners.length||owners.includes(c?.id)||ownerNames.includes(target))&&(!org||!c||[c.org,c.name].some(x=>norm34(x||'').split(' ').includes(org))||ownerNames.includes(org)))key=only
 }
 list.push({key,label:'Resolução nº '+num+'/'+year})
 body=body.slice(m[0].length)
 let sep=body.match(/^\s*(?:,|;|\be\b)\s*(?:resolu(?:cao|coes)\s+)?(?=(?:n[º°o.s]*\s*)?\d+\s*[\/-])/)
 if(!sep)break
 body=body.slice(sep[0].length)
 }
 return list.length?list:null
}
function rows28(c,rows){
 const db=master182()
 return rows.flatMap(r=>{
 const text=r.p.at(-1),a=resolutions28(text,c,db)
 if(!a)return [r]
 if(a.length>1&&(/\b(?:arts?\.?|artigos?)\s*\d/i.test(text)||a.some(x=>!x.key)))return []
 return a.filter(x=>x.key).map(x=>({...r,key28:x.key,branch28:a.length>1?[x.label]:[]}))
 })
}

function expand186(notify=true){let count=0;for(let c of s.contests.filter(c=>c.independent18&&(!window.refreshTarget1812||c.id===window.refreshTarget1812))){let rows=(c.program96||[]).slice();for(let r of rows28(c,rows)){let leaf=r.p.at(-1),k=r.key28||key182(leaf);if(r.ids.some(id=>topicById(id)?.article182))continue;if(!k||(laws34(leaf).length>1&&!/alterações|alteracoes|alterada|alterado|redação dada/i.test(leaf))||(/\b(?:cap[ií]tulo|t[ií]tulo|se[cç][aã]o)\b/i.test(leaf)&&k!=="cf"&&!articleScope1824(leaf).length))continue;let src=source182(k);if(typeof scope1824==='function')src=scope1824(leaf,src,k);if(!src.length)continue;let lib=library182()[k];if(lib&&!master182().has(k))lib.contestIds=[...new Set([...(lib.contestIds||[]),c.id])];let parent=r.ids.map(topicById).find(Boolean);if(!parent||parent.article182)continue;let ids=[];for(let a of src){let art=art182(a.t);if(!art)continue;let t=s.topics.find(t=>t.contestId===c.id&&t.lawKey182===k&&t.article182===art&&t.d===parent.d);if(!t){t={id:uid16(),d:parent.d,t:a.t,done:!!a.done||!!parent.done,q:false,reviews:[],review172:!!a.review172,contestId:c.id,lawKey182:k,article182:art};s.topics.push(t);count++}let ap=path52(a),at=ap.findIndex(x=>key182(x)===k);setPath52(t,[...r.p,...(r.branch28||[]),...ap.slice(at>=0?at+1:0).filter(x=>x!==a.t)]);ids.push(t.id);record96(c,{section:r.section,d:r.d,p:[...path52(t),t.t],num:''},t.id)}if(ids.length){parent.lawExpanded182=true;c.linked=[...new Set([...(c.linked||[]),...ids])];}}}persist16();if(notify){render();notify21(count+' referências de artigos adicionadas. Registros anteriores preservados.');}return count;}function expandAll182(){return expand186(true)}
const render182=flow21.current("render");flow21.use("render","86-7496",function(){render182();let nav=$('nav');if(nav&&!nav.querySelector('#libNav182')){let b=document.createElement('button');b.id='libNav182';b.innerHTML='<span class="libIcon187">⚖</span><span>Legislações</span>';b.onclick=showLib182;nav.append(b)}});render();
