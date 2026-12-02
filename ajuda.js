/* ajuda.js — Central de Ajuda do PCM, carregada sob demanda (ProperCare-backlog#256 Parte 1, junção com o estudo #326).
   Parte 1: 🎓 Treinamentos (trilha por papel, passo a passo com o print) e o "🎓 Aprender esta tela" no ⓘ.
   A base dos passos é ajuda/passos.js (a aprovação é o merge da PR — E2 da #256). O banco guarda só o "visto" de cada pessoa
   (pc_treino / pc_treino_visto, SQL 166_PC_TREINO). Quem carrega este arquivo é o bloco PCM V391 do index.html (window.V391).
   Próximas etapas que moram aqui: ▶ guia na tela (C5), chamados (C1), assistente (C3). */
(function () {
  'use strict';
  if (window.AJUDA && window.AJUDA.versao) return;
  var AJUDA = window.AJUDA = window.AJUDA || {};
  AJUDA.versao = 'AJUDA-1';

  // ═══ 0 · utilidades ═══════════════════════════════════════════════════════════════════════════════════════════════
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  // texto da base: só <b>…</b> e entidades passam (o resto é escapado) — a base é do repositório, mas a tela não confia
  function rico(s) { return esc(s).replace(/&lt;b&gt;/g, '<b>').replace(/&lt;\/b&gt;/g, '</b>'); }
  function ls(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {}
    return null;
  }
  function estreita() { try { return window.innerWidth < 1000; } catch (e) { return false; } }
  function base() { return (window.V391 && V391.base) || 'ajuda/'; }

  // ═══ 1 · os dados: a base (arquivo) e o visto (banco) ═════════════════════════════════════════════════════════════
  var D = AJUDA.D = { base: null, vistos: null, eu: null, erroBase: '', erroBanco: '', semSql: false, pend: {} };
  var vooBase = null, vooVistos = null;
  // a base é um .js (window.AJUDA_BASE = {JSON};) carregado por <script>: funciona no GitHub Pages e no file:// da bancada (fetch não)
  AJUDA.carregarBase = function () {
    if (D.base) return Promise.resolve(D.base);
    if (vooBase) return vooBase;
    var v = (window.V391 && V391.build) || '';
    vooBase = new Promise(function (ok, nao) {
      var s = document.createElement('script'); s.src = base() + 'passos.js' + (v ? '?v=' + encodeURIComponent(v) : ''); s.async = true;
      s.onload = function () {
        var j = window.AJUDA_BASE;
        if (!j || j.formato !== 1 || !Array.isArray(j.trilhas) || !j.passos) { vooBase = null; D.erroBase = 'Os treinamentos não abriram. Recarregue a página.'; nao(new Error('formato')); return; }
        D.base = j; D.erroBase = ''; ok(j);
      };
      s.onerror = function () { vooBase = null; try { s.remove(); } catch (e) {} D.erroBase = 'Os treinamentos não abriram. Recarregue a página.'; nao(new Error('passos.js')); };
      document.head.appendChild(s);
    });
    return vooBase;
  };
  function rpc(fn, p, escrita) {
    if (typeof _v200Rpc !== 'function') return Promise.reject(Object.assign(new Error('sem rpc'), { v200: 'sem_sql' }));
    return _v200Rpc(fn, { p: p || {} }, !!escrita);
  }
  function chavePend() { return D.eu && D.eu.id ? 'pcm_ajuda_pend_' + String(D.eu.id).replace(/[^\w-]/g, '_') : ''; }
  function lerPend() { var k = chavePend(); if (!k) return {}; try { var o = JSON.parse(ls(k) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  function gravarPend(o) { var k = chavePend(); if (!k) return; ls(k, Object.keys(o).length ? JSON.stringify(o) : null); }
  AJUDA.carregarVistos = function (forcar) {
    if (D.vistos && !forcar) return Promise.resolve(D.vistos);
    if (vooVistos) return vooVistos;
    vooVistos = rpc('pc_treino', {}).then(function (d) {
      vooVistos = null;
      if (!d || d.ok !== true) throw new Error('resposta sem ok');
      D.eu = d.eu || null; D.vistos = d.vistos || {}; D.erroBanco = ''; D.semSql = false;
      // "visto" que não chegou ao banco (sem rede): conta como visto e vai agora
      var pend = lerPend(), falta = [];
      Object.keys(pend).forEach(function (id) { var r = +pend[id] || 0; if ((D.vistos[id] || 0) < r) { D.vistos[id] = r; falta.push({ id: id, rev: r }); } });
      if (!falta.length) gravarPend({}); else enviar(falta);
      return D.vistos;
    }, function (e) {
      vooVistos = null;
      D.semSql = !!(e && e.v200 === 'sem_sql');
      if (!D.vistos) D.vistos = {};
      D.erroBanco = D.semSql ? '' : 'Sem conexão: o que você viu agora vale só neste computador até voltar.';
      return D.vistos;
    });
    return vooVistos;
  };
  function enviar(itens) {
    if (!itens.length || D.semSql || !D.eu) return;
    rpc('pc_treino_visto', { itens: itens }, true).then(function () {
      var p = lerPend(); itens.forEach(function (i) { if ((+p[i.id] || 0) <= i.rev) delete p[i.id]; }); gravarPend(p);
    }, function (e) {
      try { console.warn('[AJUDA] o "visto" não chegou ao banco (vai na próxima leitura):', e && e.message); } catch (x) {}
      var p = lerPend(); itens.forEach(function (i) { p[i.id] = Math.max(+p[i.id] || 0, i.rev); }); gravarPend(p);
    });
  }
  // marca o passo como visto na revisão atual (só se ainda não foi visto nela)
  function marcar(id) {
    var P = D.base && D.base.passos[id]; if (!P || !D.vistos) return;
    var rev = +P.rev || 1;
    if ((D.vistos[id] || 0) >= rev) return;
    D.vistos[id] = rev;
    enviar([{ id: id, rev: rev }]);
  }
  AJUDA.marcar = marcar;

  // ═══ 2 · o estado de cada passo ══════════════════════════════════════════════════════════════════════════════════
  // novo = nunca visto · mudou = visto numa revisão menor · visto = visto na revisão atual
  function estado(id) {
    var P = D.base.passos[id], v = (D.vistos || {})[id] || 0, rev = +P.rev || 1;
    return !v ? 'novo' : v < rev ? 'mudou' : 'visto';
  }
  AJUDA.estado = function (id) { return D.base && D.base.passos[id] ? estado(id) : ''; };
  function trilha(aba) { var t = null; (D.base.trilhas || []).forEach(function (x) { if (!t && x.aba === aba) t = x; }); return t; }
  AJUDA.trilha = function (aba) { return D.base ? trilha(aba) : null; };
  // os passos que ensinam uma tela do PCM (o "🎓 Aprender esta tela" do ⓘ — E3 da #256)
  AJUDA.passosDaTela = function (tela) {
    var out = []; if (!D.base || !tela) return out;
    (D.base.trilhas || []).forEach(function (t) {
      t.passos.forEach(function (id) { var P = D.base.passos[id]; if (P && (P.telas || []).indexOf(tela) >= 0) out.push({ id: id, aba: t.aba, rot: t.rot, titulo: P.titulo }); });
    });
    return out;
  };

  // ═══ 3 · a tela ═════════════════════════════════════════════════════════════════════════════════════════════════════
  var S = AJUDA.S = { sel: {}, mudouAoAbrir: {}, el: {} };
  var CSS = [
    '.ajd-tr{color:var(--text,#101828);font-size:13px;padding:2px 2px 24px}',
    '.ajd-top{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:12px}',
    '.ajd-h{font-size:20px;font-weight:700;line-height:1.2;margin:0}',
    '.ajd-sub{font-size:12px;color:var(--text-muted,#667085);margin-top:3px}',
    '.ajd-nov{display:flex;align-items:center;gap:10px;background:#FFFAEB;border:1px solid #FEC84B;color:#93370D;border-radius:10px;padding:9px 12px;margin-bottom:12px;font-size:12.5px}',
    '.ajd-nov .btn{margin-left:auto}',
    '.ajd-av{background:#F9FAFB;border:1px solid #EAECF0;color:#475467;border-radius:10px;padding:8px 12px;margin-bottom:12px;font-size:12.5px}',
    '.ajd-grade{display:grid;grid-template-columns:330px minmax(0,1fr);gap:14px;align-items:start}',
    '.ajd-lista{display:flex;flex-direction:column;gap:6px}',
    '.ajd-passo{display:flex;gap:10px;align-items:flex-start;background:#fff;border:1px solid #EAECF0;border-radius:10px;padding:9px 12px;cursor:pointer;text-align:left;font:inherit;color:inherit;width:100%}',
    '.ajd-passo:hover{background:#FCFCFD}',
    '.ajd-passo.on{border-color:#EE7625;box-shadow:0 0 0 2px rgba(240,119,37,.15)}',
    '.ajd-n{flex:0 0 24px;height:24px;border-radius:50%;background:#F2F4F7;color:#475467;font-weight:700;font-size:12px;line-height:24px;text-align:center}',
    '.ajd-passo.visto .ajd-n{background:#ECFDF3;color:#067647}',
    '.ajd-passo.on .ajd-n{background:#EE7625;color:#fff}',
    '.ajd-t{font-weight:600;font-size:13px;display:block}',
    '.ajd-cam{font-size:11.5px;color:#667085;margin-top:2px;display:block}',
    '.ajd-mudou{margin-left:auto;align-self:flex-start;font-size:10.5px;font-weight:700;color:#93370D;background:#FEF0C7;border-radius:20px;padding:2px 8px;white-space:nowrap}',
    '.ajd-det{background:#fff;border:1px solid #EAECF0;border-radius:12px;padding:14px 16px;position:sticky;top:10px}',
    '.ajd-det h3{font-size:16px;margin:0 0 4px}',
    '.ajd-caminho{display:flex;flex-wrap:wrap;gap:4px;align-items:center;margin:8px 0 10px;font-size:12px}',
    '.ajd-caminho span{background:#F2F4F7;border-radius:6px;padding:3px 8px;font-weight:600}',
    '.ajd-caminho i{font-style:normal;color:#98A2B3}',
    '.ajd-faca{margin:0 0 10px 18px;padding:0;font-size:13px;line-height:1.6}',
    '.ajd-obs{font-size:12.5px;color:#475467;margin:0 0 12px}',
    '.ajd-oque{background:#FFFAEB;border-left:3px solid #EE7625;border-radius:6px;padding:7px 10px;font-size:12.5px;margin-bottom:12px}',
    '.ajd-prints{display:flex;gap:12px;flex-wrap:wrap;background:#F2F4F7;border-radius:10px;padding:12px;justify-content:center}',
    '.ajd-prints button{border:0;padding:0;background:none;cursor:zoom-in;flex:0 1 auto;max-width:100%}',
    '.ajd-prints img{display:block;height:auto;border-radius:8px;box-shadow:0 1px 4px rgba(0,0,0,.18);max-width:100%}',
    '.ajd-prints.alto img{width:210px}',
    '.ajd-prints.largo img{width:100%}',
    '.ajd-rod{display:flex;justify-content:space-between;align-items:center;margin-top:12px;gap:8px;flex-wrap:wrap}',
    '.ajd-conf{font-size:11.5px;color:#98A2B3}',
    '.ajd-vis{position:fixed;inset:0;z-index:9900;background:rgba(12,17,29,.92);display:flex;align-items:center;justify-content:center;cursor:zoom-out}',
    '.ajd-vis img{max-width:calc(100vw - 60px);max-height:calc(100vh - 60px);object-fit:contain;border-radius:6px}',
    '.ajd-in{flex-direction:column;cursor:default}',
    '.ajd-in .ajd-l1{display:flex;gap:10px;width:100%}',
    '.ajd-in .ajd-faca,.ajd-in .ajd-obs,.ajd-in .ajd-oque,.ajd-in .ajd-prints{margin-top:8px}',
    '.ajd-in .ajd-prints.alto img{width:150px}',
    '.v332-ajd{margin-top:12px;border-top:1px solid #EAECF0;padding-top:10px}',
    '.v332-ajd h4{margin:0 0 6px;font-size:12px;text-transform:uppercase;letter-spacing:.03em;color:#344054}',
    '.v332-ajd button{display:block;width:100%;text-align:left;border:1px solid #EAECF0;background:#fff;border-radius:8px;padding:6px 10px;margin-bottom:4px;font:inherit;font-size:12.5px;cursor:pointer}',
    '.v332-ajd button:hover{background:#FFF6ED;border-color:#F7B27A}',
    '.v332-ajd small{color:#667085}'
  ].join('\n');
  function css() {
    if (document.getElementById('ajudaCss')) return;
    var s = document.createElement('style'); s.id = 'ajudaCss'; s.textContent = CSS; document.head.appendChild(s);
  }

  function caminhoHtml(c) { return (c || []).map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('<i>›</i>'); }
  function camTexto(c) { return (c || []).join(' › '); }
  function itemHtml(id, i, sel, dentro) {
    var P = D.base.passos[id], st = estado(id), on = id === sel;
    var n = st === 'visto' && !on ? '✓' : String(i + 1);
    var cls = 'ajd-passo' + (st === 'visto' ? ' visto' : '') + (on ? ' on' : '');
    var cab = '<span class="ajd-n">' + n + '</span><span><span class="ajd-t">' + esc(P.titulo) + '</span><span class="ajd-cam">' + esc(camTexto(P.caminho)) + '</span></span>' +
              (st === 'mudou' || S.mudouAoAbrir[id] ? '<span class="ajd-mudou">mudou</span>' : '');
    if (dentro) return '<div class="' + cls + ' ajd-in" data-ajd-passo="' + esc(id) + '"><div class="ajd-l1">' + cab + '</div>' + corpoHtml(id) + '</div>';
    return '<button type="button" class="' + cls + '" data-ajd-passo="' + esc(id) + '" aria-pressed="' + on + '">' + cab + '</button>';
  }
  function printsHtml(P) {
    var ps = P.prints || []; if (!ps.length) return '';
    var largo = /^PCM$/.test((P.caminho || [])[0] || '');   // o print do PCM é largo; o do PCF, de celular, alto
    return '<div class="ajd-prints ' + (largo ? 'largo' : 'alto') + '">' + ps.map(function (x) {
      return '<button type="button" data-ajd="ver" data-src="' + esc(base() + x.src) + '" title="Ver grande"><img loading="lazy" src="' + esc(base() + x.src) + '" alt="' + esc(x.alt || '') + '"></button>';
    }).join('') + '</div>';
  }
  function corpoHtml(id) {
    var P = D.base.passos[id];
    return '<ol class="ajd-faca">' + (P.faca || []).map(function (f) { return '<li>' + rico(f) + '</li>'; }).join('') + '</ol>' +
           (P.obs ? '<p class="ajd-obs">' + rico(P.obs) + '</p>' : '') +
           (P.mudou && (estado(id) === 'mudou' || S.mudouAoAbrir[id]) ? '<div class="ajd-oque"><b>O que mudou</b> · ' + rico(P.mudou) + '</div>' : '') +
           printsHtml(P);
  }
  function detalheHtml(t, id) {
    var P = D.base.passos[id], i = t.passos.indexOf(id);
    return '<div class="ajd-det" data-ajd-det="' + esc(id) + '"><h3>' + (i + 1) + ' · ' + esc(P.titulo) + '</h3>' +
           '<div class="ajd-caminho">' + caminhoHtml(P.caminho) + '</div>' + corpoHtml(id) +
           '<div class="ajd-rod"><span class="ajd-conf">conferido no ' + esc(P.conferido || '') + '</span><span>' +
           (i > 0 ? '<button type="button" class="btn btn-secondary btn-sm" data-ajd="ir" data-id="' + esc(t.passos[i - 1]) + '">← Passo ' + i + '</button> ' : '') +
           (i < t.passos.length - 1 ? '<button type="button" class="btn btn-primary btn-sm" data-ajd="ir" data-id="' + esc(t.passos[i + 1]) + '">Passo ' + (i + 2) + ' →</button>' : '') +
           '</span></div></div>';
  }
  // o passo que abre: o escolhido; senão o 1º que mudou; senão o 1º não visto; senão o 1º
  function escolher(t) {
    var s = S.sel[t.aba];
    if (s && t.passos.indexOf(s) >= 0) return s;
    var m = t.passos.filter(function (id) { return estado(id) === 'mudou'; })[0] || t.passos.filter(function (id) { return estado(id) === 'novo'; })[0] || t.passos[0];
    return (S.sel[t.aba] = m);
  }
  function pintar(el, aba) {
    if (!el) return;
    css(); S.el[aba] = el;
    if (!D.base) {
      el.innerHTML = '<div class="ajd-tr"><div class="ajd-av">' + esc(D.erroBase || 'Carregando…') + '</div></div>';
      return;
    }
    var t = trilha(aba);
    if (!t) { el.innerHTML = '<div class="ajd-tr"><div class="ajd-av">Esta trilha ainda não existe.</div></div>'; return; }
    var sel = escolher(t);
    // os que mudaram ficam marcados "mudou" até sair da tela, mesmo depois de vistos (a pessoa vê o que mudou)
    t.passos.forEach(function (id) { if (estado(id) === 'mudou') S.mudouAoAbrir[id] = true; });
    marcar(sel);   // o passo à vista conta como visto já no contador
    var vistos = t.passos.filter(function (id) { return estado(id) === 'visto'; }).length;
    var mud = t.passos.filter(function (id) { return estado(id) === 'mudou'; });
    var h = '<div class="ajd-tr" data-ajd-aba="' + esc(aba) + '"><div class="ajd-top"><div><h2 class="ajd-h">' + esc(t.titulo) + '</h2>' +
            '<div class="ajd-sub">' + esc(t.sub || '') + ' · ' + vistos + ' de ' + t.passos.length + ' vistos</div></div></div>';
    if (mud.length) h += '<div class="ajd-nov" data-ajd-nov="1"><span>🆕 <b>' + mud.length + (mud.length === 1 ? ' passo mudou' : ' passos mudaram') +
                         '</b> desde a sua última visita.</span><button type="button" class="btn btn-secondary btn-sm" data-ajd="entendi">Entendi</button></div>';
    if (D.erroBanco) h += '<div class="ajd-av">' + esc(D.erroBanco) + '</div>';
    if (estreita()) {
      h += '<div class="ajd-lista">' + t.passos.map(function (id, i) { return itemHtml(id, i, sel, id === sel); }).join('') + '</div>';
    } else {
      h += '<div class="ajd-grade"><div class="ajd-lista">' + t.passos.map(function (id, i) { return itemHtml(id, i, sel, false); }).join('') + '</div>' +
           detalheHtml(t, sel) + '</div>';
    }
    h += '</div>';
    el.innerHTML = h;
    if (!el.__ajd) { el.__ajd = true; el.addEventListener('click', clique); }
  }
  AJUDA.pintar = function (el, aba) {
    pintar(el, aba);   // "Carregando…" na hora
    return AJUDA.carregarBase().then(function () { return AJUDA.carregarVistos(); }).then(function () { pintar(el, aba); }, function () { pintar(el, aba); });
  };
  AJUDA.abrirPasso = function (aba, id) { S.sel[aba] = id; };
  AJUDA.sair = function () { S.mudouAoAbrir = {}; };
  function clique(ev) {
    var el = ev.currentTarget, raiz = el.querySelector('[data-ajd-aba]'), aba = raiz && raiz.getAttribute('data-ajd-aba'); if (!aba) return;
    var b = ev.target.closest && ev.target.closest('[data-ajd],[data-ajd-passo]'); if (!b || !el.contains(b)) return;
    var a = b.getAttribute('data-ajd');
    if (a === 'ver') { ver(b.getAttribute('data-src')); return; }
    if (a === 'ir') { S.sel[aba] = b.getAttribute('data-id'); pintar(el, aba); try { el.scrollIntoView({ block: 'start' }); } catch (e) {} return; }
    if (a === 'entendi') {
      var t = trilha(aba), m = t.passos.filter(function (id) { return estado(id) === 'mudou'; });
      if (m.length) S.sel[aba] = m[0];
      pintar(el, aba); return;
    }
    if (b.hasAttribute('data-ajd-passo') && !b.classList.contains('ajd-in')) { S.sel[aba] = b.getAttribute('data-ajd-passo'); pintar(el, aba); }
  }
  function ver(src) {
    var d = document.createElement('div'); d.className = 'ajd-vis mob-keep'; d.innerHTML = '<img alt="" src="' + esc(src) + '">';
    function fim() { try { d.remove(); } catch (e) {} document.removeEventListener('keydown', tecla, true); }
    function tecla(ev) { if (ev.key === 'Escape') { ev.stopPropagation(); fim(); } }
    d.addEventListener('click', fim); document.addEventListener('keydown', tecla, true);
    document.body.appendChild(d);
  }
  var larg = estreita();
  window.addEventListener('resize', function () {
    var agora = estreita(); if (agora === larg) return; larg = agora;
    Object.keys(S.el).forEach(function (aba) { var el = S.el[aba]; if (el && el.offsetParent) pintar(el, aba); });
  });

  // ═══ 4 · "🎓 Aprender esta tela" no ⓘ (E3 da #256) ════════════════════════════════════════════════════════════════
  AJUDA.aprenderHtml = function (tela) {
    var ps = AJUDA.passosDaTela(tela); if (!ps.length) return '';
    return '<div class="v332-ajd" data-ajd-tela="' + esc(tela) + '"><h4>🎓 Aprender esta tela</h4>' + ps.slice(0, 4).map(function (x) {
      return '<button type="button" data-ajd-aprender="' + esc(x.aba) + '|' + esc(x.id) + '">' + esc(x.titulo) + ' <small>· trilha ' + esc(x.rot) + '</small></button>';
    }).join('') + '</div>';
  };
})();
