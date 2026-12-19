// Deterministic artwork keeps the exported carousel repeatable offline.
const main = document.querySelector("main");
const svg = (w,h,s) => '<svg aria-hidden="true" viewBox="0 0 '+w+' '+h+'" xmlns="http://www.w3.org/2000/svg">'+s+'</svg>';
const repeat = (count, draw) => Array.from({length:count},(_,i)=>draw(i)).join("");
let seed = 1214;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const stars = repeat(176, i => {
  const x = Math.floor(rand()*1080), y = Math.floor(rand()*1320);
  return i%31 === 0 ? '<path transform="translate('+x+' '+y+')" d="M0 -16Q1 -1 13 0Q1 1 0 16Q-1 1 -13 0Q-1 -1 0 -16" fill="white"/>'
    : '<circle cx="'+x+'" cy="'+y+'" r="'+(rand()*1.9+.6)+'" fill="#b5d6ff" opacity="'+(rand()*.72+.23)+'"/>';
});
main.insertAdjacentHTML("afterbegin",'<div class="stars">'+svg(1080,1350,stars)+'</div>');
if (!main.querySelector('header')) main.querySelector('.stars').insertAdjacentHTML('afterend','<header><div><img src="assets/orvix.svg" alt="">Orvix</div><small>'+main.dataset.topic+'</small></header>');
if (main.querySelector(".orbit")) {
  const orbit = main.querySelector(".orbit");
  const ring = front => svg(1080,670,'<g transform="rotate(-17 540 335)" fill="none">'+repeat(3,i=>{
    const r=459+45*i, h=174+18*i;
    return '<path d="M'+(540-r)+' 335a'+r+' '+h+' 0 0 '+(front?0:1)+' '+(2*r)+' 0" stroke="'+['#c1eaff','#817aff','#5d6eaa'][i]+'" stroke-width="'+[3,1.8,1.3][i]+'" opacity="'+[.92,.75,.68][i]+'"/>';
  })+'</g>');
  orbit.insertAdjacentHTML("afterbegin",ring(false));
  orbit.querySelector('.giant').innerHTML=repeat(40,i=>'<span style="left:'+(39-i)*.7+'px;top:'+(39-i)+'px;color:hsl('+(247-i*.6)+' 68% '+(29+i*.67)+'%)">5</span>');
  orbit.querySelector('.giant').insertAdjacentHTML('afterend',ring(true));
}
if (main.classList.contains("deep")) {
  const waves = repeat(44,i=>'<path d="M-10 '+(250+i*3)+' C270 '+(10+i*10)+' 340 '+(480-i*6)+' 665 '+(213+i*4)+' S990 '+(107+i*10)+' 1110 '+(132+i*6)+'" fill="none" stroke="hsl('+(190+i*1.27)+' 93% 68%)" stroke-width="2.8" opacity="'+(1-i*.019)+'"/>');
  main.querySelector(".waves").innerHTML=svg(1080,500,waves);
}
