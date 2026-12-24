
// Normalize broken decimal headings before parsing, retaining the source draft.
const parseBefore85=flow21.current("parse75");
flow21.use("parse75","24-111",function(raw){return parseBefore85(String(raw).replace(/(\d)\s*\.\s*(?=\d)/g,'$1.'));});
function compact85(v){return norm61(String(v||'').replace(/^\s*\d+(?:\s*\.\s*\d+)*[.)]?\s+/,'').replace(/\s+\d+\.?$/,'')).replace(/\s/g,'');}
function match85(x){let d=disc75(x.d),q=compact85(x.p.at(-1));if(d<0||q.length<4)return [];let ts=s.topics.filter(t=>base79(t,d)),parent=compact85(x.p.at(-2));let exact=ts.filter(t=>compact85(t.t)===q);if(exact.length===1&&q.length>=10)return exact;let hits=ts.filter(t=>{let p=path52(t),v=compact85(t.t);return (v===q||q.length>=12&&v.includes(q))&&(q.length>=12||parent&&p.some(a=>compact85(a).includes(parent)));});if(hits.length===1)return hits;return [];}
const rematchBefore85=rematch79;rematch79=function(i){let n=rematchBefore85(i);for(let x of draft77(i).rows||[]){if(x.manual79||x.mode==='link')continue;let hits=match85(x);if(hits.length===1){x.ids=[hits[0].id];x.mode='link';n++;}}store77();return n;};
