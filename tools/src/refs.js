// ===================== The References tab: short lessons for an exercise, with links to reliable pages =====================
// build.js puts REFS right above this (refs.json, see refs.py): the sites; the lessons, each [group, titles, texts, example,
// what the example prints, links]; the lessons of every level and every problem; and a few pages that always help.
// The two titles and texts are English and Vietnamese. A link is [site, rest of the address, title of the page].
const refsOf = L => ((L.x ? REFS.ex[L.id] : REFS.levels[L.k]) || '').split(' ').map(k => REFS.cards[k]).filter(Boolean);
const refLang = l => REFS.sites[l[0]][2];
// Pages in Vietnamese come first in the Vietnamese interface, and are left out of the English one.
const refSort = links => LANG === 'vi' ? [...links].sort((a, b) => (refLang(b) === 'vi') - (refLang(a) === 'vi')) : links.filter(l => refLang(l) === 'en');
const refURL = ([s, path]) => REFS.sites[s][1] + encodeURI(path.replace(/ /g, '_'));
// The last word of a title stays on one line with the arrow behind it.
const refLinks = links => `<ul class="rlinks">` + refSort(links).map(l => { const lang = refLang(l), [, start, end] = /^(.* )?(\S+)$/.exec(l[2]);
  return `<li><a href="${esc(refURL(l))}" target="_blank" rel="noopener noreferrer" hreflang="${lang}"><span class="rsrc">${esc(REFS.sites[l[0]][0])}</span>` +
    `<span class="rt" lang="${lang}">${esc(start || '')}</span><span class="rend"><span class="rt" lang="${lang}">${esc(end)}</span>${LANG === 'vi' ? `<span class="rlang">${lang.toUpperCase()}</span>` : ''}` +
    `<svg class="i"><use href="#i-open"/></svg></span><span class="vh"> ${t('refNewTab')}</span></a></li>`; }).join('') + `</ul>`;
function drawRefs(L) {
  const v = LANG === 'vi' ? 1 : 0;
  $('#refs').innerHTML = refHead(t('refsNote')) + refsOf(L).map(([g, title, text, code, out, links], i) =>
    `<section class="ref"><h3><span>${esc(title[v])}</span><span class="rg ${g}">${t('refG_' + g)}</span></h3><p>${text[v]}</p>` +
    codeBox(code, 'ref', i) + `<div class="refout"><b>${t('refOut')}</b><pre>${esc(out)}</pre></div>` +
    `<h4>${t('refMore')}</h4>${refLinks(links)}</section>`).join('') +
    `<section class="ref"><h3>${t('refAlways')}</h3>${refLinks(REFS.more)}</section>`;
}
