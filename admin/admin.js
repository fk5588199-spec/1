const $=s=>document.querySelector(s);
let current={};
async function api(path,body){
  const r=await fetch(path,{method:body!==undefined?"POST":"GET",headers:body!==undefined?{"Content-Type":"application/json"}:{},body:body!==undefined?JSON.stringify(body):undefined,credentials:"same-origin",cache:"no-store"});
  let j={};try{j=await r.json()}catch{}
  if(!r.ok)throw Error(j.error||"Request failed. Please try again.");
  return j;
}
function addPhoto(p={}){
  const w=document.createElement("div");w.className="photo-row";
  const urlLabel=document.createElement("label");urlLabel.textContent="Image URL (HTTPS)";
  const url=document.createElement("input");url.className="url";url.type="url";url.placeholder="https://...";url.value=p.url||"";
  const capLabel=document.createElement("label");capLabel.textContent="Caption";
  const caption=document.createElement("input");caption.className="caption";caption.placeholder="A favourite memory";caption.value=p.caption||"";
  const remove=document.createElement("button");remove.type="button";remove.className="remove";remove.textContent="Remove";remove.onclick=()=>w.remove();
  w.append(urlLabel,url,capLabel,caption,remove);$("#photos").append(w);
}
function load(d){
  current=d||{};
  document.querySelectorAll("[data-field]").forEach(e=>e.value=current[e.dataset.field]||"");
  $("#photos").replaceChildren();
  (current.photos||[]).forEach(addPhoto);
}
async function login(){
  $("#login").disabled=true;$("#loginError").textContent="";
  try{
    await api("/api/login",{password:$("#password").value});
    $("#loginBox").hidden=true;$("#editor").hidden=false;
    load(await api("/api/content"));
  }catch(e){$("#loginError").textContent=e.message}
  finally{$("#login").disabled=false}
}
$("#login").onclick=login;
$("#password").onkeydown=e=>{if(e.key==="Enter")login()};
$("#addPhoto").onclick=()=>{if(document.querySelectorAll(".photo-row").length<6)addPhoto();else $("#saveMessage").textContent="You can add up to six photos."};
$("#logout").onclick=async()=>{
  try{await api("/api/logout",{});}catch(e){$("#saveMessage").textContent=e.message}
  location.reload();
};
$("#save").onclick=async()=>{
  const d={...current};
  document.querySelectorAll("[data-field]").forEach(e=>d[e.dataset.field]=e.value);
  d.photos=[...document.querySelectorAll(".photo-row")].map(w=>({url:w.querySelector(".url").value.trim(),caption:w.querySelector(".caption").value.trim()})).filter(p=>p.url);
  const invalid=d.photos.some(p=>{try{return new URL(p.url).protocol!=="https:"}catch{return true}});
  if(invalid){$("#saveMessage").textContent="Every photo link must be a valid HTTPS URL.";return}
  try{
    $("#save").disabled=true;$("#status").textContent="Saving…";$("#saveMessage").textContent="";
    await api("/api/save",d);current=d;
    $("#status").textContent="Saved";$("#saveMessage").textContent="Your changes are now live.";
  }catch(e){$("#status").textContent="Not saved";$("#saveMessage").textContent=e.message}
  finally{$("#save").disabled=false}
};