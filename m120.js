
function sync213(){
 if(!s.eq213)return
 const by=new Map(s.topics.filter(t=>!t.contestId).map(t=>[t.id,t]))
 const rf=new Map(s.contests.filter(c=>c.rf20!=null).map(c=>[c.id,c.rf20]))
 const pairs=[]
 for(const t of s.topics){
 if(!t.contestId||!t.rKey20)continue
 const ids=s.eq213[rf.get(t.contestId)+'|'+t.rKey20]
 if(!ids?.length||!ids.every(i=>by.has(i)))continue
 const masters=ids.map(i=>by.get(i))
 t.baseIds=[...new Set([...(t.baseIds||[]),...ids])]
 for(const m of masters)m.master213=true; pairs.push([t,masters])
 if(t.done&&!t.was213)for(const m of masters)m.done=true
 if(!t.done&&t.was213===true)t.pending213=true
 if(t.done)t.pending213=false
 }
 for(const [t,masters] of pairs)t.was213=t.done=!t.pending213&&masters.every(m=>m.done)
}
const priorPersist213=persist16
persist16=function(){sync213();if(typeof indexRecords21==="function"){registerDisciplines21();indexRecords21(s)}return priorPersist213()}

sync213()

