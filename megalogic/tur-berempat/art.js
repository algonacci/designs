const black = '#100e15', cream = '#efecec', coral = '#fc6736', pink = '#ffb0b0';
const repeat = (n, fn) => Array.from({length:n}, (_,i) => fn(i)).join('');
const star = `<svg viewBox="0 0 40 40" stroke="${coral}" stroke-width="5">${repeat(4,i=>`<path d="M20 0V40" transform="rotate(${i*45} 20 20)"/>`)}</svg>`;
document.querySelectorAll('article').forEach((a,i)=>{
  const logo = a.classList.contains('light') ? 'black-raven' : 'pink-flamingo';
  a.insertAdjacentHTML('afterbegin',`<header><img alt="Megalogic" src="assets/horizontal-${logo}.svg"><div class="tag">${star} Aplikasi travel</div></header>`);
  a.insertAdjacentHTML('beforeend',`<footer><div class="counter">0${i+1}<span></span>05</div>${i===4?'<span>@megalogic.id</span>':'<i></i>'}</footer>`);
});

function mountain(day) {
  const sky=day?pink:coral, hill=day?coral:pink;
  return `
  <rect width="300" height="274" fill="${sky}"/>
  <circle cx="106" cy="102" r="63" fill="${cream}"/>
  <path fill="${hill}" d="M0 142L43 123 57 107 68 103 81 87 109 109 136 119 198 92 262 131 300 111V274H0Z"/>
  <path fill="${black}" d="M0 213L55 182 84 150 110 132 136 107 159 71 173 67 180 56 190 56 194 63 212 67 219 83 237 100 253 124 300 156V274H0Z"/>
  <path fill="${sky}" d="M187 62L173 103 159 121 153 135 103 174 137 135 143 122 165 98 178 71Z M202 76L236 144 217 125 207 102Z M183 98L181 128 167 146Z M213 81L255 141 240 124Z"/>
  <path fill="${cream}" d="M0 183Q40 171 83 184T174 176L202 171Q155 199 0 196ZM45 206Q154 191 221 154L300 162V173Q239 173 209 183T45 206"/>
  <path d="M0 207L43 190 61 192 83 185 139 207 213 194 252 176 300 187V274H0" fill="${hill}"/>
  <path d="M0 197Q35 191 94 219T248 209L300 189V274H0" fill="${black}"/>
  <path d="M112 274Q192 250 146 243T174 220Q149 229 177 236T155 274" fill="${cream}"/>
  ${repeat(10,i=>`<path transform="translate(${i<5?12+19*i:211+(i-5)*20} ${i<5?208+i*6:226-(i-5)*5}) scale(${.48+(i*31%70)/100})" fill="${black}" d="M-21 0L-10 -22H-16L-7 -40H-11L0 -71L11 -40H7L16 -22H10L21 0Z"/>`)}
  <path stroke="${black}" fill="none" stroke-width="3.5" d="M38 72q10 0 15 8q1 -8 12 -12M69 51q9 1 12 7q4 -9 13 -9M103 70q9 0 12 6q4 -7 12 -9"/>`;
}

const personIcon = `<svg viewBox="0 0 32 32" fill="${black}"><circle cx="16" cy="9" r="7"/><path d="M3 30a13 12 0 0 1 26 0Z"/></svg>`;
document.querySelectorAll('.ticket').forEach((t,i)=>{
  const day=t.dataset.day, sat=day==='Sabtu', paper=sat?cream:pink;
  t.innerHTML=`
    <svg viewBox="0 0 822 274">
    <clipPath id="edge${i}"><path d="M22 0H679a19 19 0 0 0 38 0H800Q822 0 822 22V252Q822 274 800 274H717a19 19 0 0 0 -38 0H22Q0 274 0 252V22Q0 0 22 0Z"/></clipPath>
    <g clip-path="url(#edge${i})">
      <rect width="822" height="274" fill="${paper}"/>
      ${mountain(sat)}
      <path d="M698 21V253" stroke="${black}" stroke-width="3" stroke-dasharray="9 10"/>
      ${repeat(35,k=>`<rect x="726" y="${34+k*6}" width="69" height="${[2,4,1,3,5,1,2,1][k%8]}" fill="${black}"/>`)}
    </g></svg>
    <div class="stub">Tur Bromo<div class="day">${day}</div><div class="detail">${personIcon}2 peserta</div></div>`;
});

function face(i) {
  const hair=[
    'M29 74Q9 33 28 28Q33 9 50 15Q66 0 80 14Q115 8 111 44L105 74L95 54V38Q66 54 42 42L36 74Z',
    'M12 114Q19 89 17 66Q10 17 58 11Q112 -1 118 54L125 114Z',
    'M29 78Q12 66 19 53Q4 36 22 29Q20 10 42 15Q52 -2 70 10Q87 -2 96 18Q116 10 113 31Q132 45 112 60L106 78Z',
    'M17 122L19 60Q17 7 69 8Q121 7 119 71L124 124Z'
  ][i];
  const skin=[pink,cream,'#e8946f',pink][i];
  return `<svg viewBox="0 0 140 140"><clipPath id="clip${i}"><circle cx="70" cy="70" r="70"/></clipPath>
  <g clip-path="url(#clip${i})">
    <rect width="140" height="140" fill="${i>1?cream:pink}"/>
    <path d="${hair}" fill="${black}"/>
    <path d="M8 145Q8 105 69 104Q128 105 132 145Z" fill="${i%2?coral:black}"/>
    <path d="M55 90V111Q69 126 84 111V90Z" fill="${skin}"/>
    <ellipse cx="69" cy="66" rx="36" ry="38" fill="${skin}"/>
    ${i===1||i===3?`<path d="M30 62Q57 55 73 33Q87 54 109 56V19H32Z" fill="${black}"/>`:''}
    ${i===0?'<path d="M31 52L31 23H101L106 37Q68 56 31 52Z" fill="#100e15"/>':''}
    <g stroke="${black}" fill="none" stroke-width="3.6" stroke-linecap="round">
    <path d="M54 62V66M84 62V66M60 84Q69 92 80 83"/>
    ${i===0||i===3?'<circle cx="53" cy="65" r="12"/><circle cx="85" cy="65" r="12"/><path d="M65 64H73"/>':''}
    </g></g></svg>`;
}
document.querySelector('.people').innerHTML=repeat(4,i=>`<div class="person ${i>1?'chosen':''}">${face(i)}Peserta ${'ABCD'[i]}</div>`);

function seat(color) {
  return `<svg viewBox="0 0 80 88" fill="${color}" stroke="${color==='none'?cream:black}" stroke-width="3"><rect x="10" y="4" width="60" height="60" rx="14"/><rect x="9" y="60" width="62" height="20" rx="9"/><rect x="3" y="44" width="13" height="28" rx="5"/><rect x="64" y="44" width="13" height="28" rx="5"/></svg>`;
}
const row = (label,count,after,colors)=>`<div class="seatTitle"><strong>${label}</strong>${count} → ${after} peserta</div><div class="row">${colors.map(seat).join('')}</div>`;
document.querySelector('.rows').innerHTML=row('Sabtu',9,7,[...Array(7).fill(pink),...Array(3).fill('none')])+row('Minggu',8,10,[...Array(8).fill(pink),coral,coral]);

document.querySelector('.panorama').innerHTML=`<svg viewBox="0 0 1080 513">
<circle cx="802" cy="207" r="159" fill="${coral}"/>
<path d="M0 251L98 187 142 192 181 160 257 209 370 161 403 161 437 129 509 170 621 190 770 134 818 180 1004 85 1080 123V513H0" fill="${pink}"/>
<path d="M0 294L136 256 223 208 306 261 358 243 411 257 513 180 576 145 603 108 636 109 665 137 704 155 778 230 848 252 966 180 1080 225V513H0" fill="${black}"/>
<path fill="${coral}" d="M617 116L570 196 483 250 557 184ZM631 126L608 199 566 245 587 197ZM653 153L714 207 732 234 683 196ZM631 171L647 237 630 209Z"/>
<path fill="${cream}" d="M0 289Q122 244 283 280T648 248Q470 318 244 296T0 320M368 326Q586 309 786 264T1080 257V279Q938 261 781 294T368 326"/>
<path fill="${coral}" d="M0 316Q89 278 271 317T785 309Q932 267 1080 295V369H0"/>
<path fill="${black}" d="M0 299Q173 312 274 346T847 320L1080 276V513H0"/>
${repeat(38,i=>`<path transform="translate(${i*30} ${i<10?321+i*4:i<25?381:362-(i-25)*6}) scale(${.3+(i*31%89)/100})" fill="${black}" d="M-29 4L-15 -30H-20L-9 -60H-15L0 -106L15 -60H9L20 -30H15L29 4Z"/>`)}
<path stroke="${black}" fill="none" stroke-width="6" d="M746 136q16 0 25 13q5 -14 23 -16M799 103q16 1 21 12q6 -14 22 -14M842 137q12 0 18 10q7 -10 18 -10"/>
</svg>`;
