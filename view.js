"use strict";
const target="https://zb-vyber-i4jdvvtx.frantisekdron.chatgpt.site/";
function openReview(){
  const fragment=location.hash;
  if(!/^#[a-zA-Z0-9_-]{32}(?:\.(?:24[LMNO]|0[1-9]|10|(?:1[1-9]|2[0-5])[A-F]))?$/.test(fragment))return;
  const url=target+fragment;
  const frame=document.createElement("iframe");
  frame.title="Schválení návrhů";
  frame.referrerPolicy="no-referrer";
  frame.allow="clipboard-write; fullscreen";
  frame.src=url;
  document.querySelector("main").replaceWith(frame);
}
openReview();
window.addEventListener("hashchange",()=>location.reload());
