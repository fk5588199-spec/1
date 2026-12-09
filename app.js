const defaults={headline:"For you, my baby.",intro:"I made this little corner of the internet just to remind you how special you are to me.",letterTitle:"A note from my heart",message:"Some people make ordinary days feel extraordinary. You are that person for me. Thank you for being you, for your smile, and for all the little moments that mean more than words can say.",signature:"Always yours ♡",photosTitle:"Us, in little pieces.",photosCaption:"A few moments I wish I could keep in my pocket forever.",photos:[{url:"https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=900",caption:"A favourite little moment"},{url:"https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=900",caption:"You make life brighter"},{url:"https://images.unsplash.com/photo-1511895426328-dc8714191300?w=900",caption:"A memory to keep"}],endingTitle:"I will always choose you.",endingText:"In every little way, on every ordinary day.",endingSignature:"With all my love ♡"};
function render(data){
  const c={...defaults,...(data||{})};
  ["headline","intro","letterTitle","message","signature","photosTitle","photosCaption","endingTitle","endingText","endingSignature"].forEach(k=>{
    const el=document.getElementById(k);if(el)el.textContent=typeof c[k]==="string"?c[k]:"";
  });
  const grid=document.getElementById("photoGrid");grid.replaceChildren();
  (Array.isArray(c.photos)?c.photos:[]).slice(0,6).forEach(p=>{
    if(!p||typeof p.url!=="string")return;
    let url;try{url=new URL(p.url)}catch{return}
    if(url.protocol!=="https:")return;
    const f=document.createElement("figure");f.className="photo-card";
    const im=document.createElement("img");im.src=url.href;im.alt=typeof p.caption==="string"&&p.caption?p.caption:"A memory";im.loading="lazy";im.decoding="async";
    const cap=document.createElement("figcaption");cap.textContent=typeof p.caption==="string"?p.caption:"";
    f.append(im,cap);grid.append(f);
  });
}
document.getElementById("openBtn").addEventListener("click",()=>{
  const letter=document.getElementById("letter");letter.classList.remove("hidden");letter.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
});
fetch("/api/content",{cache:"no-store"}).then(r=>{if(!r.ok)throw new Error("Content unavailable");return r.json()}).then(render).catch(()=>render(defaults));