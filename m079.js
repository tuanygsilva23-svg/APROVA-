
// V17.35: virtual planning groups, no new master topics.
const groups30=new Map();
function group30(name,members){let ids=[...new Set(members.map(t=>String(t.id)))].sort(),d=members[0].d,id='group30:'+JSON.stringify([d,name,ids]);let g={id,d,t:name,review172:members.every(t=>t.review172),group30:{name,ids,d}};groups30.set(id,g);return g}
const lookup30=topicById;topicById=function(id){let t=lookup30(id);if(t)return t;if(groups30.has(String(id)))return groups30.get(String(id));let p=s.plans.find(p=>String(p.topicId)===String(id)&&p.group30);if(p)return {id:p.topicId,d:p.d,t:p.group30.name,group30:p.group30,review172:p.group30.ids.every(x=>lookup30(x)?.review172)};};
const disc30=disc75;disc75=function(v){let k=norm61(v).replace(/[^a-z0-9]/g,'');if(/^(analise(?:de)?dados|dados)(?:nocoesde)?estatistica(?:e)?(?:inteligenciaartificial|ia)$/.test(k)){let d=activeDisc107((n,i)=>i).find(i=>/^(analise(?:de)?dados|dados)estatistica(?:e)?(?:inteligenciaartificial|ia)$/.test(norm61(names[i]).replace(/[^a-z0-9]/g,'')));if(d!==undefined)return d;}return disc30(v)};
