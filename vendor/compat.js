if(!Uint8Array.prototype.toHex)Object.defineProperty(Uint8Array.prototype,'toHex',{value:function(){return Array.from(this,b=>b.toString(16).padStart(2,'0')).join('')}})
if(!Uint8Array.fromHex)Uint8Array.fromHex=s=>Uint8Array.from(s.match(/../g)||[],x=>parseInt(x,16))
if(!Uint8Array.prototype.toBase64)Object.defineProperty(Uint8Array.prototype,'toBase64',{value:function(){let s='';for(let i=0;i<this.length;i+=8192)s+=String.fromCharCode(...this.subarray(i,i+8192));return btoa(s)}})
if(!Uint8Array.fromBase64)Uint8Array.fromBase64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
if(!Promise.withResolvers)Promise.withResolvers=function(){let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b});return {promise,resolve,reject}}
