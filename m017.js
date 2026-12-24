
const discBefore78=disc75;
disc75=function(n){let d=discBefore78(n);if(d>=0)return d;let k=key77(n).replace(/^(?:conhecimentos(?:basicos|especificos|especializados)|conhecimentosgerais)+/,'');return names.findIndex(x=>key77(x)===k);};
candidates77=function(x){let d=disc75(x.d),ts=s.topics.filter(t=>!t.contestId&&t.d===d),k=key77(x.p.at(-1));if(!k)return [];let exact=ts.filter(t=>key77(t.t)===k);if(exact.length>1){let parents=x.p.slice(0,-1).map(key77),matched=exact.filter(t=>parents.some(p=>path52(t).some(a=>key77(a)===p)));if(matched.length===1)return matched;}return exact.length?exact:ts.filter(t=>path52(t).some(p=>key77(p)===k));};
