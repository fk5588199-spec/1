const enc=new TextEncoder();
function b64(a){return btoa(String.fromCharCode(...new Uint8Array(a))).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")}
async function sign(s,key){const k=await crypto.subtle.importKey("raw",enc.encode(key),{name:"HMAC",hash:"SHA-256"},false,["sign"]);return b64(await crypto.subtle.sign("HMAC",k,enc.encode(s)))}
function constantTimeEqual(a,b){const x=enc.encode(a),y=enc.encode(b);let diff=x.length^y.length;const n=Math.max(x.length,y.length);for(let i=0;i<n;i++)diff|=(x[i]||0)^(y[i]||0);return diff===0}
export async function authorized(req,env){
  const c=req.headers.get("Cookie")||"";
  const item=c.split(";").map(v=>v.trim()).find(v=>v.startsWith("lf_admin="));
  if(!item||!env.SESSION_SECRET)return false;
  const p=item.slice("lf_admin=".length).split(".");
  if(p.length!==2)return false;
  const t=Number(p[0]),now=Date.now();
  if(!Number.isFinite(t)||now-t>43200000||t>now+60000)return false;
  return constantTimeEqual(p[1],await sign(p[0],env.SESSION_SECRET));
}