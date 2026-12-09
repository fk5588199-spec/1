const defaults={headline:"For you, my baby.",intro:"I made this little corner of the internet just to remind you how special you are to me.",letterTitle:"A note from my heart",message:"Some people make ordinary days feel extraordinary. You are that person for me. Thank you for being you, for your smile, and for all the little moments that mean more than words can say.",signature:"Always yours ♡",photosTitle:"Us, in little pieces.",photosCaption:"A few moments I wish I could keep in my pocket forever.",photos:[{url:"https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=900",caption:"A favourite little moment"},{url:"https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=900",caption:"You make life brighter"},{url:"https://images.unsplash.com/photo-1511895426328-dc8714191300?w=900",caption:"A memory to keep"}],endingTitle:"I will always choose you.",endingText:"In every little way, on every ordinary day.",endingSignature:"With all my love ♡"};
export async function onRequestGet({env}) {
  let data = null;
  if (env.CONTENT) {
    try { data = await env.CONTENT.get("site-content", "json"); }
    catch (error) { return Response.json({error:"Content storage is temporarily unavailable."},{status:503,headers:{"Cache-Control":"no-store"}}); }
  }
  return Response.json(data || defaults, {headers:{"Cache-Control":"no-store"}});
}