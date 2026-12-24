// Vector Wi-Fi mark with a layered bevel and a fragmented right edge.
const repeat = (count, draw) => Array.from({length:count}, (_, i) => draw(i)).join('')
let seed = 20261217
const rng = () => (seed = seed * 16807 % 2147483647) / 2147483647
const palette = ['#b7ffff','#22d3ee','#3594ff','#455cff','#ff5a7d']
const pixel = () => {
  const x = 685 + rng()*335, y = 62 + rng()*355
  const w = 2 + rng()**3*27, h = rng()>.7 ? 3 : w
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${palette[Math.floor(rng()*5)]}" opacity="${.15+rng()*.8}"/>`
}
const peak = i => {
  const x=i*12, d=Math.abs(x-540)
  const h=3+Math.pow(Math.sin(x*.027),4)*Math.exp(-Math.pow((d-422)/105,2))*(26+rng()*134)
  return `<path d="M${x} ${322-h/2}v${h}" stroke="${x>540?'#ff7694':'#79f9ff'}" opacity="${.25+rng()*.48}" stroke-width="4" stroke-linecap="round"/>`
}
const ring = (r,thickness) => {
  const p=rad=>[Math.sin(.829)*rad, Math.cos(.829)*rad]
  const [a,b]=p(r), [c,d]=p(r-thickness),s=r-thickness
  return `M${-a} ${-b}A${r} ${r} 0 0 1 ${a} ${-b}L${c} ${-d}A${s} ${s} 0 0 0 ${-c} ${-d}Z`
}
const mark = [452,320,188].map(r=>`<path d="${ring(r,78)}"/>`).join('')+'<circle r="48"/>'
const use = style=>`<use href="#glyph" ${style}/>`
const bands = [[0,92,0],[92,106,35],[106,118,-24],[118,165,0],[165,173,47],[173,194,-7],[194,242,0],[242,259,-45],[259,264,63],[264,293,0],[293,311,20],[311,324,-16],[324,690,0]]
const svg = `
<svg viewBox="0 0 1080 588" xmlns="http://www.w3.org/2000/svg">
<defs>
  <linearGradient id="glass" x1="0" y1=".1" x2=".9" y2=".86">
    <stop stop-color="#097fa6"/><stop offset=".18" stop-color="#4cf7ff"/>
    <stop offset=".3" stop-color="#d8ffff"/><stop offset=".46" stop-color="#3be8fa"/>
    <stop offset=".7" stop-color="#089ccf"/><stop offset="1" stop-color="#6469fe"/>
  </linearGradient>
  <linearGradient id="edge"><stop stop-color="#3145b8"/><stop offset=".12" stop-color="#094682"/>
    <stop offset=".37" stop-color="#19b8e5"/><stop offset=".67" stop-color="#3454de"/>
    <stop offset=".94" stop-color="#0b235f"/><stop offset="1" stop-color="#547aff"/></linearGradient>
  <linearGradient id="light" x2="0" y2="1"><stop stop-color="white"/><stop offset=".58" stop-color="#67edff"/><stop offset="1" stop-color="#076ece"/></linearGradient>
  <radialGradient id="glow"><stop stop-color="#34e6ff" stop-opacity=".55"/><stop offset="1" stop-color="#0db9ff" stop-opacity="0"/></radialGradient>
  <filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="19"/></filter>
  <g id="glyph" stroke-linejoin="round">${mark}</g>
  <g id="object" transform="translate(545 468) rotate(-10) skewX(-5) scale(1 .87)">
    ${use('fill="#04bdff" filter="url(#blur)" opacity=".5"')}
    ${repeat(32,i=>use(`x="${(31-i)*.68}" y="${31-i}" stroke="url(#edge)" stroke-width="10" fill="url(#edge)"`))}
    ${use('fill="url(#glass)" stroke="url(#light)" stroke-width="10"')}
    ${use('fill="url(#glass)" stroke="#e7feff" stroke-opacity=".82" stroke-width="2"')}
  </g>
  <clipPath id="left"><rect width="594" height="588"/></clipPath>
  ${bands.map(([y,end],i)=>`<clipPath id="slice${i}"><rect x="594" y="${y}" width="486" height="${end-y}"/></clipPath>`).join('')}
</defs>
<g fill="none" stroke="#3095c4" opacity=".36">
${[306,369,438].map((r,i)=>`<ellipse cx="539" cy="312" rx="${r}" ry="${r*.57}" transform="rotate(-14,539,312)" stroke-dasharray="${['2 10','none','6 18'][i]}" stroke-width="${i===1?1:3}"/>`).join('')}
</g>
<ellipse cx="553" cy="555" rx="234" ry="21" fill="url(#glow)"/>
${repeat(91,peak)}
${repeat(92,pixel)}
<use href="#object" clip-path="url(#left)"/>
${bands.map(([, ,offset],i)=>`<g clip-path="url(#slice${i})">
  ${offset? `<use href="#object" x="${offset+13}" style="filter:brightness(.95) hue-rotate(158deg) saturate(2)"/>` : ''}
  <use href="#object" x="${offset}"/>
</g>`).join('')}
${repeat(24,pixel)}
</svg>`
document.querySelector('#signal').innerHTML=svg
