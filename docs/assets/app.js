const $ = i => document.getElementById(i), esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]))
$('mb').onclick = () => $('nav').classList.toggle('open')
document.querySelector('nav .on')?.scrollIntoView({ block: 'center' })
document.addEventListener('click', e => { const i = e.target.closest('figure img'); if (i) { $('big').firstChild.src = i.src; $('big').hidden = false } else if (e.target.closest('#big')) $('big').hidden = true; if (!e.target.closest('.find')) $('r').hidden = true })
let k = -1
$('q').oninput = () => { k = -1; const w = $('q').value.trim().toLowerCase().split(/\s+/).filter(Boolean); if (!w.length) { $('r').hidden = true; return }
  const m = IDX.map(x => ({ x, p: w.every(v => (x.t + x.s).toLowerCase().includes(v)) ? 2 : w.every(v => (x.t + x.s + x.b).toLowerCase().includes(v)) ? 1 : 0 })).filter(y => y.p).sort((a, b) => b.p - a.p).slice(0, 20)
  $('r').innerHTML = m.length ? m.map(({ x }) => `<a href="${x.u}">${esc(x.t)}<small>${esc(x.s)}</small></a>`).join('') : '<p>검색 결과가 없다. 다른 검색어를 입력한다.</p>'; $('r').hidden = false }
$('q').onkeydown = e => { const a = [...$('r').querySelectorAll('a')]; if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); a[k]?.classList.remove('on'); k = (k + (e.key === 'ArrowDown' ? 1 : -1) + a.length) % (a.length || 1); a[k]?.classList.add('on'); a[k]?.scrollIntoView({ block: 'nearest' }) } if (e.key === 'Enter') (a[k] || a[0])?.click(); if (e.key === 'Escape') $('r').hidden = true }
document.addEventListener('keydown', e => { if (e.key === 'Escape') $('big').hidden = true })
