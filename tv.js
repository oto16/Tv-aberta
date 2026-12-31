// versao: 16
(function(){var s=document.createElement('style');s.textContent="\nhtml,body{margin:0;width:1920px;height:1080px;overflow:hidden;background:#0f0f13;color:#fff;font-family:sans-serif}\n#topo{display:flex;align-items:center;padding:28px 70px 12px}\n#topo img{width:56px;height:56px;border-radius:18px;margin-right:18px}\n#topo b{font-size:36px}\n#dica{margin-left:auto;color:#8a8a94;font-size:22px}\n#destaque{height:250px;margin:0 60px;border-radius:36px;background:linear-gradient(110deg,#3b2270,#1b1b25 70%);display:flex;align-items:center;padding:0 60px}\n#destaque .capa{width:320px;height:160px;display:flex;align-items:center;justify-content:center;margin-right:50px}\n#destaque img{max-width:320px;max-height:160px}\n#dnome{font-size:52px;font-weight:bold}\n#dinfo{font-size:26px;color:#b9b4cc;margin-top:12px}\n#busca{display:none;width:1800px;margin:20px 60px 0;box-sizing:border-box;padding:18px 36px;font-size:30px;border-radius:44px;border:3px solid transparent;background:#22222a;color:#fff;outline:none}\n#busca:focus{border-color:#fff}\n#lista{height:700px;overflow:hidden;padding:0 60px}\nh2{margin:18px 0 4px 10px;font-size:28px}\n.fila{display:flex;overflow:hidden;padding:12px}\n.cartao{flex:0 0 270px;height:165px;margin-right:22px;background:#1d1d25;border-radius:28px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font-size:21px;border:3px solid transparent;box-sizing:border-box;transition:transform .15s}\n.cartao img{max-width:170px;max-height:80px;margin-bottom:12px}\n.cartao span{width:240px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.foco{border-color:#fff;background:#2d2550;transform:scale(1.08)}\n#nav{position:fixed;left:560px;bottom:30px;width:800px;display:flex;padding:10px;border-radius:60px;background:rgba(32,32,42,.94);border:1px solid rgba(255,255,255,.18);box-shadow:0 12px 40px #000}\n#nav div{flex:1;text-align:center;padding:18px 0;font-size:25px;border-radius:44px;color:#aaaab4}\n#nav .ativa{background:rgba(139,92,246,.4);color:#fff}\n#nav .foco{background:#fff;color:#000;transform:none}\nobject,video{position:absolute;left:0;top:0;width:1920px;height:1080px}\n#player{display:none;position:fixed;left:0;top:0;width:1920px;height:1080px}\n#aviso{position:absolute;left:60px;bottom:60px;padding:20px 36px;border-radius:40px;background:rgba(28,28,36,.85);font-size:30px;z-index:2}\nbody.tocando{background:transparent}\nbody.tocando #tela{display:none}\nbody.tocando #player{display:block}\n#nav{left:460px;width:1000px}\n#previa{display:none;position:static;width:320px;height:180px;object-fit:cover;border-radius:24px}\n#osd{display:none;position:absolute;left:0;bottom:0;width:1920px;box-sizing:border-box;padding:180px 80px 50px;background:linear-gradient(transparent,#000 75%);z-index:3}\n#osd h1{margin:0;font-size:52px}#osd p{font-size:26px;color:#ccc}\n.bts{display:flex}.bts div{padding:18px 34px;margin-right:18px;border-radius:44px;background:rgba(255,255,255,.16);font-size:28px}\n.bts div.foco{background:#fff;color:#000}\n#perfis{display:none;position:fixed;left:0;top:0;width:1920px;height:1080px;background:#0f0f13;z-index:9;flex-direction:column;align-items:center;justify-content:center}\n#perfis .bts div{width:220px;height:220px;padding:0;display:flex;align-items:center;justify-content:center;text-align:center}";document.head.appendChild(s);document.body.innerHTML="\n<div id=\"tela\">\n  <div id=\"topo\"><img src=\"icon.png\" alt=\"\"><b>Aurora TV</b><div id=\"dica\">OK: assistir &nbsp;\u2022&nbsp; Amarelo: favoritar &nbsp;\u2022&nbsp; Voltar: menu</div></div>\n  <div id=\"destaque\"><div class=\"capa\"><video id=\"previa\" muted></video><img id=\"dlogo\" alt=\"\"></div><div><div id=\"dnome\"></div><div id=\"dinfo\"></div></div></div>\n  <input id=\"busca\" type=\"text\" placeholder=\"Buscar canal\">\n  <div id=\"lista\">Carregando canais...</div>\n  <div id=\"nav\"></div>\n</div>\n<div id=\"player\">\n  <object id=\"av\" type=\"application/avplayer\"></object>\n  <video id=\"video\" autoplay></video>\n  <div id=\"aviso\"></div><div id=\"osd\"><h1 id=\"onome\"></h1><p id=\"oinfo\"></p><div class=\"bts\" id=\"obts\"></div></div>\n</div>\n<div id=\"perfis\"><h1>Quem est\u00e1 assistindo?</h1><div class=\"bts\" id=\"pbts\"></div></div>";})();
var LISTA = 'https://iptv-org.github.io/iptv/countries/br.m3u';
var av = window.webapis && webapis.avplay;
var canais = [], filas = [], linha = 0, coluna = 0, atual = null, relogio;
var $ = function (id) { return document.getElementById(id); };
var favoritos = [];
try { favoritos = JSON.parse(localStorage.getItem('favoritos')) || []; } catch (e) {}

var ABAS = ['Início', 'Buscar', 'Favoritos', 'Recentes', 'Perfis', 'Ajustes', 'Canais'];
var CATEGORIAS = { Animation: 'Animação', Auto: 'Carros', Business: 'Negócios', Classic: 'Clássicos', Comedy: 'Comédia',
  Cooking: 'Culinária', Culture: 'Cultura', Documentary: 'Documentários', Education: 'Educação', Entertainment: 'Entretenimento',
  Family: 'Família', General: 'Geral', Kids: 'Infantil', Legislative: 'Legislativo', Lifestyle: 'Estilo de vida',
  Movies: 'Filmes', Music: 'Música', News: 'Notícias', Outdoor: 'Ar livre', Relax: 'Relaxar', Religious: 'Religião',
  Science: 'Ciência', Series: 'Séries', Shop: 'Compras', Sports: 'Esportes', Travel: 'Viagem', Weather: 'Clima' };
var aba = 0, naNav = false, navFoco = 0, recentes = [];
try { recentes = JSON.parse(localStorage.getItem('recentes')) || []; } catch (e) {}

function guardar(chave, valor) {
  try { localStorage.setItem(chave, JSON.stringify(valor)); } catch (e) {}
}

// tira qualidade, avisos entre colchetes e a região do nome
function curto(nome) {
  return nome.replace(/\s*\[[^\]]*\]/g, '').replace(/\s*\(\d+[pi]\)/g, '')
    .replace(/\s+Latin America Brazil$/i, '').trim();
}

function ler(texto) {
  var lista = [], c = null;
  texto.split('\n').forEach(function (l) {
    l = l.trim();
    if (l.indexOf('#EXTINF') === 0) {
      var logo = /tvg-logo="([^"]*)"/.exec(l), grupo = /group-title="([^";]*)/.exec(l);
      var g = grupo && grupo[1] && grupo[1] !== 'Undefined' ? grupo[1] : 'Outros';
      var id = /tvg-id="([^"]*)"/.exec(l);
      c = { id: id ? id[1] : '', nome: curto(l.slice(l.lastIndexOf(',') + 1)), logo: logo ? logo[1] : '', grupo: CATEGORIAS[g] || g };
    } else if (c && l.indexOf('http') === 0) {
      c.url = l; lista.push(c); c = null;
    }
  });
  return lista;
}

function porUrl(urls) {
  var saida = [];
  urls.forEach(function (u) {
    canais.some(function (c) { if (c.url === u) { saida.push(c); return true; } return false; });
  });
  return saida;
}

function secoes() {
  if (aba === 1) {
    var q = $('busca').value.toLowerCase();
    var achados = canais.filter(function (c) { return c.nome.toLowerCase().indexOf(q) >= 0; });
    var blocos = [];
    for (var i = 0; i < achados.length; i += 6) blocos.push([i ? '' : 'Resultados', achados.slice(i, i + 6)]);
    return blocos;
  }
  if (aba === 2) return [['Favoritos', porUrl(favoritos)]];
  if (aba === 3) return [['Vistos recentemente', porUrl(recentes)]];
  var grupos = {};
  canais.forEach(function (c) { (grupos[c.grupo] = grupos[c.grupo] || []).push(c); });
  return Object.keys(grupos).sort().map(function (n) { return [n, grupos[n]]; });
}

function montar() {
  var caixa = $('lista');
  caixa.innerHTML = '';
  $('busca').style.display = aba === 1 ? 'block' : 'none';
  $('destaque').style.display = aba === 1 ? 'none' : '';
  filas = secoes().filter(function (s) { return s[1].length; }).map(function (s) {
    var bloco = document.createElement('div'), titulo = document.createElement('h2'), fila = document.createElement('div');
    titulo.textContent = s[0]; fila.className = 'fila';
    bloco.appendChild(titulo); bloco.appendChild(fila); caixa.appendChild(bloco);
    return { bloco: bloco, el: fila, itens: s[1] };
  });
  if (!filas.length) caixa.textContent = aba === 2 ? 'Use o botão amarelo para favoritar um canal.'
    : aba === 3 ? 'Os canais assistidos aparecem aqui.' : 'Nenhum canal encontrado.';
  focar();
}

// cada fileira desenha só os cartões visíveis, para não pesar na TV
function desenhar(f, inicio, foco) {
  f.el.innerHTML = '';
  f.itens.slice(inicio, inicio + 6).forEach(function (c, i) {
    var d = document.createElement('div');
    d.className = 'cartao' + (inicio + i === foco ? ' foco' : '');
    if (c.logo) {
      var img = document.createElement('img');
      img.src = c.logo;
      img.onerror = function () { this.style.display = 'none'; };
      d.appendChild(img);
    }
    var nome = document.createElement('span');
    nome.textContent = c.nome; d.appendChild(nome); f.el.appendChild(d);
  });
}

function destacar(c) {
  $('dnome').textContent = c ? c.nome : 'Aurora TV';
  $('dinfo').textContent = c ? c.grupo + (favoritos.indexOf(c.url) >= 0 ? ' • ★ Favorito' : '') + ' • Pressione OK para assistir' : '';
  $('dlogo').style.display = c && c.logo ? '' : 'none';
  if (c && c.logo) $('dlogo').src = c.logo;
}

function focar() {
  linha = Math.max(0, Math.min(linha, filas.length - 1));
  var f0 = filas[linha];
  coluna = f0 ? Math.max(0, Math.min(coluna, f0.itens.length - 1)) : 0;
  filas.forEach(function (f, i) {
    var visivel = i >= linha && i < linha + 3;
    f.bloco.style.display = visivel ? '' : 'none';
    if (visivel) desenhar(f, i === linha ? Math.max(0, coluna - 5) : 0, i === linha && !naNav ? coluna : -1);
  });
  destacar(f0 && f0.itens[coluna]);
  $('nav').innerHTML = '';
  ABAS.forEach(function (n, i) {
    var d = document.createElement('div');
    d.textContent = n;
    d.className = (i === aba ? 'ativa' : '') + (naNav && i === navFoco ? ' foco' : '');
    $('nav').appendChild(d);
  });
}

function abrirAba(n) {
  if (n === 5) { ajustes(); return; }
  if (n === 6) { listaCanais(); return; }
  if (n === 4) { naNav = false; escolher(); return; }
  aba = n; linha = 0; coluna = 0; naNav = false;
  if (n === 1) $('busca').value = '';
  montar();
  if (n === 1) $('busca').focus();
}

function avisar(s, fixo) {
  clearTimeout(relogio);
  $('aviso').textContent = s; $('aviso').style.display = 'block';
  if (!fixo) relogio = setTimeout(function () { $('aviso').style.display = 'none'; }, 4000);
}

function parar() {
  semPrevia();
  if (av) { try { av.stop(); av.close(); } catch (e) {} }
  else { $('video').pause(); $('video').removeAttribute('src'); }
}

function tocar(c) {
  parar();
  atual = c;
  recentes = [c.url].concat(recentes.filter(function (u) { return u !== c.url; })).slice(0, 12);
  guardar('recentes', recentes);
  document.body.className = 'tocando';
  avisar(c.nome + ' • carregando...', true);
  var falha = function () { avisar('Este canal não abriu. Use ↑ ↓ para trocar.', true); };
  if (!av) {
    $('video').onplaying = function () { avisar(c.nome); };
    $('video').onerror = falha;
    $('video').src = c.url;
    return;
  }
  $('video').style.display = 'none';
  try {
    av.open(c.url);
    av.setDisplayRect(0, 0, 1920, 1080);
    av.setListener({ onerror: falha });
    av.prepareAsync(function () { av.play(); avisar(c.nome); }, falha);
  } catch (e) { falha(); }
}

function trocar(passo) {
  var itens = filas[linha].itens;
  coluna = (coluna + passo + itens.length) % itens.length;
  tocar(itens[coluna]);
}

function fechar() {
  parar(); atual = null; document.body.className = ''; if (aba === 3) montar(); else focar();
}

function teclaNaLista(k) {
  if (naNav) {
    if (k === 37) navFoco = Math.max(0, navFoco - 1);
    else if (k === 39) navFoco = Math.min(ABAS.length - 1, navFoco + 1);
    else if (k === 13) { abrirAba(navFoco); return; }
    else if (k === 38) { if (filas.length) naNav = false; else if (aba === 1) { $('busca').focus(); naNav = false; } }
    else return;
    focar();
    return;
  }
  var f = filas[linha];
  if (k === 37) coluna--;
  else if (k === 39) coluna++;
  else if (k === 38) {
    if (linha === 0 && aba === 1) { $('busca').focus(); return; }
    linha--; coluna = 0;
  } else if (k === 40) {
    if (linha >= filas.length - 1) { naNav = true; navFoco = aba; } else { linha++; coluna = 0; }
  } else if (k === 13 && f) { tocar(f.itens[coluna]); return; }
  else if ((k === 405 || k === 70) && f) {
    var url = f.itens[coluna].url, i = favoritos.indexOf(url);
    if (i < 0) favoritos.push(url); else favoritos.splice(i, 1);
    guardar('favoritos', favoritos);
    if (aba === 2) montar(); else focar();
    return;
  } else return;
  focar();
}

document.addEventListener('keydown', function (e) {
  var k = e.keyCode;
  if (atual) {
    if (k === 10009 || k === 27) fechar();
    else if (k === 38 || k === 427) trocar(1);
    else if (k === 40 || k === 428) trocar(-1);
    else if (k === 13) avisar(atual.nome);
    return;
  }
  if (document.activeElement === $('busca')) {
    // 65376 e 65385: botões concluir e cancelar do teclado da TV
    if (k === 13 || k === 40 || k === 65376 || k === 65385 || k === 10009) {
      e.preventDefault();
      $('busca').blur();
      naNav = !filas.length; navFoco = aba; linha = 0; coluna = 0;
      focar();
    }
    return;
  }
  // Voltar: vai para a barra, depois ao Início, depois sai
  if (k === 10009) {
    if (!naNav && filas.length) { naNav = true; navFoco = aba; focar(); }
    else if (aba !== 0) abrirAba(0);
    else tizen.application.getCurrentApplication().exit();
    return;
  }
  if (k >= 37 && k <= 40) e.preventDefault();
  teclaNaLista(k);
});

$('busca').addEventListener('input', function () { linha = 0; coluna = 0; montar(); });

document.addEventListener('visibilitychange', function () {
  if (atual) { if (document.hidden) parar(); else tocar(atual); }
});

if (window.tizen && tizen.tvinputdevice) {
  ['ColorF2Yellow', 'ChannelUp', 'ChannelDown'].forEach(function (n) {
    try { tizen.tvinputdevice.registerKey(n); } catch (e) {}
  });
}

function carregar() {
  var x = new XMLHttpRequest();
  x.open('GET', LISTA);
  x.timeout = 20000;
  x.onload = function () { canais = ler(x.responseText); if (canais.length) montar(); else x.onerror(); };
  x.onerror = x.ontimeout = function () {
    if (!canais.length) $('lista').textContent = 'Falha ao carregar. Tentando de novo...';
    setTimeout(carregar, 5000);
  };
  x.send();
}
carregar();

// perfis: o primeiro usa as chaves antigas, para não perder nada
var perfis = ['Principal'], perfil = 0, pf = 0, escolhendo = false;
try { perfis = JSON.parse(localStorage.getItem('perfis')) || perfis; } catch (e) {}
var guardarBase = guardar;
guardar = function (k, v) { guardarBase(perfil ? k + perfil : k, v); };
function lerChave(k) { try { return JSON.parse(localStorage.getItem(perfil ? k + perfil : k)) || []; } catch (e) { return []; } }
function botoes(el, nomes, foco) {
  el.innerHTML = '';
  nomes.forEach(function (n, i) { var d = document.createElement('div'); d.textContent = n; if (i === foco) d.className = 'foco'; el.appendChild(d); });
}
function opcoes() { return perfis.concat(perfis.length < 5 ? ['+ Novo perfil'] : []); }
function escolher() { escolhendo = true; pf = perfil; semPrevia(); $('perfis').style.display = 'flex'; botoes($('pbts'), opcoes(), pf); }

// prévia sem som no destaque
var pvUrl = '', pvTempo;
function semPrevia() {
  clearTimeout(pvTempo); pvUrl = '';
  var v = $('previa'); if (v.getAttribute('src')) { v.pause(); v.removeAttribute('src'); v.load(); } v.style.display = 'none';
  var m = document.querySelector('.capa.tocando'); if (m) m.classList.remove('tocando');
}
var destacarBase = destacar;
destacar = function (c) {
  if (c && c.url === pvUrl) return;
  semPrevia(); destacarBase(c);
  if (!c || atual || escolhendo || naNav || aba === 1) return;
  pvUrl = c.url;
  pvTempo = setTimeout(function () {
    var v = $('previa'); v.muted = !cfg.som;
    v.onplaying = function () { v.style.display = 'block'; $('dlogo').style.display = 'none'; if (v.parentNode.className.indexOf('capa') >= 0) v.parentNode.classList.add('tocando'); };
    v.src = c.url; var p = v.play(); if (p) p.catch(function () { v.muted = true; var q = v.play(); if (q) q.catch(function () {}); });
  }, 1500);
};

// controles do player no estilo streaming
var bt = 1, pausado = false, cheio = false, sumir, modo = 'botoes', vz = 0;
function mostrar() {
  clearTimeout(sumir);
  var itens = filas[linha].itens;
  $('aviso').style.display = 'none'; $('osd').style.display = 'block';
  $('onome').textContent = atual.nome;
  $('oinfo').textContent = '● Ao vivo   ' + atual.grupo + qualidade() + (modo === 'botoes' ? '   ↓ mais canais' : '');
  if (modo === 'botoes') botoes($('obts'), ['Anterior', pausado ? 'Continuar' : 'Pausar', 'Próximo',
    favoritos.indexOf(atual.url) >= 0 ? '★ Favorito' : '☆ Favoritar', cheio ? 'Ajustar' : 'Preencher', 'Áudio/Legendas'], bt);
  else botoes($('obts'), [0, 1, 2, 3, 4].map(function (i) { return itens[(vz + i) % itens.length].nome.slice(0, 18); }), 0);
  if (!pausado) sumir = setTimeout(esconder, 5000);
}
function esconder() { clearTimeout(sumir); modo = 'botoes'; $('osd').style.display = 'none'; }
function pausar() {
  pausado = !pausado;
  try { if (av) av[pausado ? 'pause' : 'play'](); else $('video')[pausado ? 'pause' : 'play'](); } catch (e) {}
}
var tocarBase = tocar;
tocar = function (c) { pausado = false; esconder(); tocarBase(c); };
var fecharBase = fechar;
fechar = function () { esconder(); fecharBase(); };
function acao() {
  if (bt === 5) faixas();
  else if (bt === 0) trocar(-1);
  else if (bt === 1) pausar();
  else if (bt === 2) trocar(1);
  else if (bt === 3) {
    var i = favoritos.indexOf(atual.url);
    if (i < 0) favoritos.push(atual.url); else favoritos.splice(i, 1);
    guardar('favoritos', favoritos);
  } else {
    cheio = !cheio;
    if (av) try { av.setDisplayMethod('PLAYER_DISPLAY_MODE_' + (cheio ? 'FULL_SCREEN' : 'LETTER_BOX')); } catch (e) {}
    else $('video').style.objectFit = cheio ? 'cover' : 'contain';
  }
}

window.addEventListener('keydown', function (e) {
  var ap = document.querySelector('.trilho .foco'); if (e.keyCode === 13 && ap && !itensM && !atual) ap.classList.add('apertado');
  if (antes(e)) return e.stopImmediatePropagation();
  var k = e.keyCode, usou = true;
  if (escolhendo) {
    if (k === 37) pf = Math.max(0, pf - 1);
    else if (k === 39) pf = Math.min(opcoes().length - 1, pf + 1);
    else if (k === 13) {
      if (pf === perfis.length) { perfis.push('Perfil ' + (pf + 1)); guardarBase('perfis', perfis); }
      perfil = pf; favoritos = lerChave('favoritos'); recentes = lerChave('recentes');
      escolhendo = false; $('perfis').style.display = 'none'; aba = 0; linha = coluna = 0; if (canais.length) montar();
    } else if (k === 10009) { escolhendo = false; $('perfis').style.display = 'none'; focar(); }
    if (escolhendo) botoes($('pbts'), opcoes(), pf);
  } else if (atual) {
    var aberto = $('osd').style.display === 'block', n = vizinhos().length;
    if (k === 10252 || k === 415 || k === 19) { if (k === 10252 || (k === 19) !== pausado) pausar(); mostrar(); }
    else if (k === 413) fechar();
    else if (k === 10009 || k === 27) { if (aberto) esconder(); else fechar(); }
    else if (k === 427) trocar(1);
    else if (k === 428) trocar(-1);
    else if (!aberto) { if ([13, 37, 38, 39, 40].indexOf(k) >= 0) { bt = 1; mostrar(); } }
    else if (modo === 'canais') {
      if (k === 37) vz = (vz + n - 1) % n;
      else if (k === 39) vz = (vz + 1) % n;
      else if (k === 38) modo = 'botoes';
      else if (k === 13) { tocar(vizinhos()[vz]); return e.stopImmediatePropagation(); }
      mostrar();
    } else {
      if (k === 37) bt = Math.max(0, bt - 1);
      else if (k === 39) bt = Math.min(5, bt + 1);
      else if (k === 40) { modo = 'canais'; vz = vizinhos().indexOf(atual); }
      else if (k === 13) acao();
      if (atual && !(k === 13 && (bt === 0 || bt === 2 || bt === 5))) mostrar();
    }
  } else usou = false;
  if (usou) { e.preventDefault(); e.stopImmediatePropagation(); }
}, true);

if (window.tizen && tizen.tvinputdevice) ['MediaPlayPause', 'MediaPlay', 'MediaPause', 'MediaStop'].forEach(function (n) {
  try { tizen.tvinputdevice.registerKey(n); } catch (e) {}
});
escolher();


// versão 3: barra no topo, ajustes, menus e controle dos pais
function ler3(k, p) { try { var v = JSON.parse(localStorage.getItem(k)); return v === null ? p : v; } catch (e) { return p; } }
var cfg = ler3('cfg', { previa: true, preencher: false, vidro: false, info: false, pin: '' }), bloq = ler3('bloq', []);
cfg.vidro = cfg.antigo = false;
function salvar() { guardarBase('cfg', cfg); guardarBase('bloq', bloq); }
var st = document.createElement('style');
st.textContent = '#nav{top:14px;bottom:auto;left:560px;width:1300px;height:64px;padding:6px}#nav div{padding:14px 0}#dica{display:none}#lista{height:690px}' +
  '#menu{display:none;position:fixed;left:0;top:0;width:1920px;height:1080px;background:rgba(0,0,0,.75);z-index:10;align-items:center;justify-content:center}' +
  '#caixa{width:900px;max-height:960px;overflow:hidden;background:#1d1d25;border-radius:44px;padding:36px}#caixa h2{margin:0 0 20px}#caixa p{font-size:28px;margin:0 0 20px;color:#ccc}' +
  '#caixa div{font-size:28px;padding:16px 30px;border-radius:36px}#caixa div.foco{background:#fff;color:#000;transform:none}#caixa input{width:100%;box-sizing:border-box;font-size:30px;padding:16px}' +
  '';
document.head.appendChild(st);
var mn = document.createElement('div'); mn.id = 'menu'; mn.innerHTML = '<div id="caixa" style="padding:36px"></div>'; document.body.appendChild(mn);
var itensM = null, mf = 0, tituloM = '', textoM = '', digitos = null, aoPin;
function menu(t, itens, texto, foco) { digitos = null; tituloM = t; itensM = itens; textoM = texto || ''; mf = foco || 0; semPrevia(); pintar(); }
function pintar() {
  var c = $('caixa'); c.innerHTML = '<h2></h2><p></p>'; c.firstChild.textContent = tituloM; c.children[1].textContent = textoM;
  var ini = Math.max(0, mf - 9);
  itensM.slice(ini, ini + 10).forEach(function (it, i) { var d = document.createElement('div'); d.textContent = it[0]; if (ini + i === mf) d.className = 'foco'; c.appendChild(d); });
  mn.style.display = 'flex';
}
function sairMenu() { mn.style.display = 'none'; itensM = null; digitos = null; if (!atual) focar(); }
function pedirPin(t, fn) { menu(t, []); digitos = [0, 0, 0, 0]; mf = 0; aoPin = fn; pintarPin(); }
function pintarPin() { textoM = '↑ ↓ muda o número, ← → anda, OK confirma:  ' + digitos.map(function (n, i) { return i === mf ? '[' + n + ']' : n; }).join(' '); pintar(); }
function comPin(fn) { if (!cfg.pin) return fn(); pedirPin('Digite o PIN', function (p) { if (p === cfg.pin) { sairMenu(); fn(); } else { textoM = 'PIN errado.'; pintar(); } }); }

function ajustes() {
}
function renomear() {
  menu('Nome do perfil', [['OK para salvar', function () {}]]);
  var i = document.createElement('input'); i.id = 'nomep'; i.value = perfis[perfil]; $('caixa').appendChild(i); i.focus();
}
function opcoesCanal(c) {
  var fav = favoritos.indexOf(c.url), b = bloq.indexOf(c.url);
  menu(c.nome, [
    ['Assistir', function () { sairMenu(); tocar(c); }],
    [fav < 0 ? 'Adicionar aos favoritos' : 'Tirar dos favoritos', function () { if (fav < 0) favoritos.push(c.url); else favoritos.splice(fav, 1); guardar('favoritos', favoritos); sairMenu(); if (aba === 2) montar(); }],
    [b < 0 ? 'Bloquear canal' : 'Desbloquear canal', function () {
      if (!cfg.pin) return menu('Controle dos pais', [['Abrir ajustes', ajustes]], 'Crie um PIN primeiro.');
      comPin(function () { if (b < 0) bloq.push(c.url); else bloq.splice(b, 1); salvar(); sairMenu(); });
    }],
    ['Fechar', sairMenu]
  ], c.grupo);
}
function faixas() {
  var lista = [];
  try { av.getTotalTrackInfo().forEach(function (t) {
    if (t.type === 'VIDEO') return;
    var lingua = ''; try { var j = JSON.parse(t.extra_info); lingua = j.language || j.track_lang || ''; } catch (e) {}
    lista.push([(t.type === 'AUDIO' ? 'Áudio ' : 'Legenda ') + (lingua || t.index), function () { try { if (t.type === 'TEXT') av.setSilentSubtitle(false); av.setSelectTrack(t.type, t.index); } catch (e) {} sairMenu(); }]);
  }); } catch (e) {}
  lista.push(['Desligar legendas', function () { try { av.setSilentSubtitle(true); } catch (e) {} $('legenda').textContent = ''; sairMenu(); }], ['Fechar', sairMenu]);
  esconder(); menu('Áudio e legendas', lista);
}
var leg = document.createElement('div'); leg.id = 'legenda'; leg.style.cssText = 'position:absolute;bottom:90px;width:100%;text-align:center;font-size:40px;text-shadow:0 0 6px #000';
$('player').appendChild(leg);

// canal bloqueado pede PIN; canal que falha é tentado de novo e depois sugere outro
var tocar3 = tocar, tentou = '';
tocar = function (c) {
  var ir = function () {
    leg.textContent = ''; tocar3(c);
    if (av) try { av.setListener({ onerror: function () { avisar('Este canal não abriu.'); }, onsubtitlechange: function (d, t) { leg.textContent = t; } }); av.setDisplayMethod('PLAYER_DISPLAY_MODE_' + (cfg.preencher ? 'FULL_SCREEN' : 'LETTER_BOX')); } catch (e) {}
    cheio = cfg.preencher; if (!av) $('video').style.objectFit = cheio ? 'cover' : 'contain';
  };
  if (bloq.indexOf(c.url) >= 0) comPin(ir); else ir();
};
var avisar3 = avisar;
avisar = function (s, fixo) {
  avisar3(s, fixo);
  if (s.indexOf('Este canal') !== 0 || !atual) return;
  var c = atual;
  if (tentou !== c.url) { tentou = c.url; setTimeout(function () { if (atual === c) tocar(c); }, 1500); return; }
  var outro = canais.filter(function (o) { return o.grupo === c.grupo && o !== c && bloq.indexOf(o.url) < 0; })[0];
  if (outro) menu('Canal fora do ar', [['Assistir ' + outro.nome, function () { sairMenu(); tocar(outro); }], ['Voltar', function () { sairMenu(); fechar(); }]]);
};
var destacar3 = destacar;
destacar = function (c) { if (c && (!cfg.previa || bloq.indexOf(c.url) >= 0 || itensM || barrado(c))) { semPrevia(); destacarBase(c); } else destacar3(c); };

// controle remoto: barra em cima, cada fileira lembra a posição, segurar OK abre opções
var segurando = 0;
function antes(e) {
  var k = e.keyCode, ok = true;
  if (itensM) {
    if ($('nomep') && document.activeElement === $('nomep')) {
      if (k === 13 || k === 65376) { perfis[perfil] = $('nomep').value.trim() || perfis[perfil]; guardarBase('perfis', perfis); $('nomep').blur(); ajustes(5); }
      else if (k === 10009 || k === 65385) { $('nomep').blur(); ajustes(5); }
      else return true;
    } else if (k === 10009 || k === 27) sairMenu();
    else if (digitos) {
      if (k === 38 || k === 40) digitos[mf] = (digitos[mf] + (k === 38 ? 1 : 9)) % 10;
      else if (k === 37) mf = Math.max(0, mf - 1);
      else if (k === 39) mf = Math.min(3, mf + 1);
      if (k === 13) aoPin(digitos.join('')); else pintarPin();
    } else if (k === 38) { mf = Math.max(0, mf - 1); pintar(); }
    else if (k === 40) { mf = Math.min(itensM.length - 1, mf + 1); pintar(); }
    else if (k === 13 && !e.repeat) itensM[mf][1]();
  } else if (atual || escolhendo) ok = false;
  else if (document.activeElement === $('busca')) {
    if (k === 38) { $('busca').blur(); naNav = true; navFoco = aba; focar(); } else ok = false;
  } else if (naNav) {
    if (k === 40) { naNav = false; if (aba === 1) $('busca').focus(); if (!filas.length && aba !== 1) naNav = true; focar(); }
    else if (k !== 38) ok = false;
  } else if (k === 38 || k === 40) {
    var n = linha + (k === 38 ? -1 : 1);
    if (n < 0) { if (aba === 1) $('busca').focus(); else { naNav = true; navFoco = aba; focar(); } }
    else if (filas[n]) { filas[linha].col = coluna; linha = n; coluna = filas[n].col || 0; focar(); }
  } else if (k === 13 && filas[linha]) {
    if (!segurando && !e.repeat) { var c = filas[linha].itens[coluna]; segurando = setTimeout(function () { segurando = -1; opcoesCanal(c); }, 700); }
  } else ok = false;
  if (ok) e.preventDefault();
  return ok;
}
window.addEventListener('keyup', function (e) {
  if (e.keyCode !== 13) return;
  if (segurando > 0) { clearTimeout(segurando); if (!itensM && !atual && filas[linha]) tocar(filas[linha].itens[coluna]); }
  segurando = 0;
}, true);
document.body.classList.toggle('vidro', cfg.vidro);
if (!ler3('intro3', false)) { guardarBase('intro3', true); menu('Bem-vindo à Aurora TV', [['Começar', sairMenu]], '↑ leva ao menu. OK assiste. Segure OK para favoritar ou bloquear.'); }
function qualidade() {
  if (!cfg.info) return '';
  try { var v = av.getCurrentStreamInfo().filter(function (i) { return i.type === 'VIDEO'; })[0], j = JSON.parse(v.extra_info); return '   ' + j.Width + '×' + j.Height; } catch (e) { return ''; }
}

// versão 4: tela inicial no estilo Tizen e exibição em blocos ou lista
var st4 = document.createElement('style');
st4.textContent = '#topo{display:none}#destaque{margin:30px 60px 0 160px;height:430px;position:relative;padding:0 60px;flex-direction:row-reverse;justify-content:space-between}' +
  '#destaque .capa{width:640px;height:360px;margin:0}#previa{width:640px;height:360px}#destaque img{max-width:420px;max-height:220px}#dnome{font-size:64px;max-width:850px}' +
  '#lista{height:620px;padding:0 0 0 148px}#busca{margin:30px 60px 0 160px;width:1700px}.cartao{flex-basis:312px}' +
  '#nav,body.vidro #nav{left:0;top:0;width:112px;height:1080px;box-sizing:border-box;padding:0 16px;border-radius:0;flex-direction:column;justify-content:center;background:#08080c;border:0;box-shadow:none;z-index:5}' +
  '#nav div{flex:none;height:80px;margin:8px 0;padding:0 24px;display:flex;align-items:center;font-size:0;white-space:nowrap}' +
  '#nav div:before{font-size:34px;width:32px;text-align:center}#nav.aberto{width:340px;box-shadow:30px 0 60px #000}#nav.aberto div{font-size:28px}#nav.aberto div:before{margin-right:24px}' +
  ['⌂', '⌕', '★', '↺', '☺', '⚙', '☰'].map(function (s, i) { return '#nav div:nth-child(' + (i + 1) + '):before{content:"' + s + '"}'; }).join('') +
  '.fila.emlista{flex-direction:column;padding:8px 60px 8px 12px}.emlista .cartao{flex:0 0 76px;height:76px;margin:0 0 12px;flex-direction:row;justify-content:flex-start;padding:0 30px;font-size:28px}' +
  '.emlista .cartao img{width:100px;max-height:52px;object-fit:contain;margin:0 30px 0 0}.emlista .cartao span{width:auto}.emlista .foco{transform:none}';
document.head.appendChild(st4);

function quantos() { return cfg.lista ? 6 : 5; }
desenhar = function (f, inicio, foco) {
  f.el.innerHTML = '';
  f.itens.slice(inicio, inicio + quantos()).forEach(function (c, i) {
    var d = document.createElement('div'); d.className = 'cartao' + (inicio + i === foco ? ' foco' : '');
    if (c.logo) { var img = document.createElement('img'); img.src = c.logo; img.onerror = function () { this.style.display = 'none'; }; d.appendChild(img); }
    var n = document.createElement('span'); n.textContent = c.nome; d.appendChild(n); f.el.appendChild(d);
  });
};
var focar3 = focar;
focar = function () {
  if (!filas.length && aba !== 1) { naNav = true; navFoco = aba; }
  focar3();
  filas.forEach(function (f, i) {
    f.el.className = cfg.lista ? 'fila emlista' : 'fila';
    if (cfg.lista) f.bloco.style.display = i === linha ? '' : 'none';
    if (f.bloco.style.display !== 'none') desenhar(f, i === linha ? Math.max(0, coluna - quantos() + 1) : 0, i === linha && !naNav ? coluna : -1);
    f.bloco.firstChild.textContent = f.bloco.firstChild.textContent.replace(/  ‹ ›$/, '') + (cfg.lista && filas.length > 1 ? '  ‹ ›' : '');
  });
  $('nav').className = naNav ? 'aberto' : '';
};

var antes3 = antes;
antes = function (e) {
  var k = e.keyCode;
  if (itensM || atual || escolhendo || document.activeElement === $('busca') || k < 37 || k > 40) return antes3(e);
  e.preventDefault();
  var irLinha = function (n) { filas[linha].col = coluna; linha = n; coluna = filas[n].col || 0; };
  if (naNav) {
    if (k === 38) navFoco = Math.max(0, navFoco - 1);
    else if (k === 40) navFoco = Math.min(ABAS.length - 1, navFoco + 1);
    else if (k === 39) { naNav = false; if (!filas.length && aba === 1) $('busca').focus(); }
  } else if (cfg.lista) {
    if (k === 38) { if (coluna > 0) coluna--; else if (aba === 1) $('busca').focus(); }
    else if (k === 40) coluna++;
    else if (k === 39) { if (filas[linha + 1]) irLinha(linha + 1); }
    else if (linha > 0) irLinha(linha - 1);
    else { naNav = true; navFoco = aba; }
  } else if (k === 37) { if (coluna > 0) coluna--; else { naNav = true; navFoco = aba; } }
  else if (k === 39) coluna++;
  else if (k === 38) { if (linha > 0) irLinha(linha - 1); else if (aba === 1) $('busca').focus(); }
  else if (filas[linha + 1]) irLinha(linha + 1);
  focar();
  return true;
};

var ajustes3 = ajustes;
ajustes = function (f) {
  ajustes3(f);
  itensM.unshift(['Exibição: ' + (cfg.lista ? 'Lista' : 'Blocos'), function () { cfg.lista = !cfg.lista; salvar(); montar(); ajustes(); }]);
  if (typeof f === 'number') mf = f + 1;
  pintar();
};
if (canais.length) montar();

// versão 5: animações no estilo da tela inicial da Tizen
var st5 = document.createElement('style');
st5.textContent = '#destaque,#lista{transition:transform .55s cubic-bezier(.2,.8,.2,1)}#lista{overflow:visible}' +
  '#nav{transition:width .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s}' +
  '.trilho{display:flex;transition:transform .45s cubic-bezier(.2,.8,.2,1)}' +
  '.trilho .cartao{position:relative;overflow:hidden;transition:transform .35s cubic-bezier(.2,.9,.3,1.25),box-shadow .35s,background .25s}' +
  '.trilho .foco{transform:scale(1.11);box-shadow:0 22px 44px #000;z-index:2}.trilho .foco.apertado{transform:scale(1.03)}' +
  '.cartao #previa{position:absolute;left:0;top:0;width:100%;height:100%;border-radius:0}' +
  '.info{height:0;opacity:0;overflow:hidden;padding-left:12px;font-size:34px;transition:height .4s,opacity .4s}.info small{display:block;font-size:22px;color:#aaaab4}.info.ver{height:84px;opacity:1}' +
  '@keyframes sobe{from{opacity:0;transform:translateY(60px)}}@keyframes surge{from{opacity:0;transform:scale(.94)}}@keyframes some{from{opacity:0}}' +
  '.bloco{animation:sobe .5s cubic-bezier(.2,.8,.2,1) both}#caixa,#perfis .bts{animation:surge .3s ease-out}#osd{animation:sobe .35s ease-out}#dnome.troca,#dinfo.troca{animation:some .4s}';
document.head.appendChild(st5);

var marcado = null, infoAberta = null, ultimaTecla = 0;
window.addEventListener('keydown', function () { ultimaTecla = Date.now(); }, true);
var previa = $('previa'), capa = previa.parentNode, montar5 = montar, focar4 = focar;
montar = function () { semPrevia(); capa.appendChild(previa); montar5(); };

focar = function () {
  if (cfg.lista) { $('destaque').style.transform = $('lista').style.transform = ''; return focar4(); }
  if (!filas.length && aba !== 1) { naNav = true; navFoco = aba; }
  linha = Math.max(0, Math.min(linha, filas.length - 1));
  var f0 = filas[linha];
  coluna = f0 ? Math.max(0, Math.min(coluna, f0.itens.length - 1)) : 0;
  var alvo = null;
  filas.forEach(function (f, i) {
    if (f.trilho && (i < linha - 1 || i > linha + 3)) { f.bloco.style.visibility = 'hidden'; return; }
    if (!f.trilho) {
      f.bloco.className = 'bloco'; f.bloco.style.animationDelay = Math.min(i, 3) * 70 + 'ms';
      f.trilho = document.createElement('div'); f.trilho.className = 'trilho'; f.el.appendChild(f.trilho); f.el.style.overflow = 'visible';
      f.info = document.createElement('div'); f.info.className = 'info'; f.bloco.appendChild(f.info);
    }
    var col = i === linha ? coluna : f.col || 0;
    // os cartões são criados aos poucos, para não pesar na TV
    while (i < linha + 3 && f.trilho.children.length < Math.min(f.itens.length, col + 14)) {
      var c = f.itens[f.trilho.children.length], d = document.createElement('div'), n = document.createElement('span');
      d.className = 'cartao';
      if (c.logo) { var img = document.createElement('img'); img.src = c.logo; img.onerror = function () { this.style.display = 'none'; }; d.appendChild(img); }
      n.textContent = c.nome; d.appendChild(n); f.trilho.appendChild(d);
    }
    f.trilho.style.transform = 'translateX(' + -Math.max(0, col - (f.passo ? 8 : 3)) * (f.passo || 334) + 'px)';
    if (i === linha && !naNav) alvo = f.trilho.children[coluna];
    var ver = i === linha && linha > 0 && !naNav;
    f.info.className = ver ? 'info ver' : 'info';
    if (ver) { if (infoAberta && infoAberta !== f.info) infoAberta.className = 'info'; infoAberta = f.info; }
    else if (infoAberta === f.info) infoAberta = null;
    if (ver) { f.info.innerHTML = '<span></span><small></small>'; f.info.firstChild.textContent = f.itens[coluna].nome; f.info.lastChild.textContent = f.itens[coluna].grupo + ' • Ao vivo'; }
    f.bloco.style.visibility = i < linha || i > linha + 3 ? 'hidden' : '';
  });
  if (marcado && marcado !== alvo) marcado.className = 'cartao';
  if (alvo) alvo.className = 'cartao foco';
  marcado = alvo;
  if (infoAberta && (!linha || naNav)) { infoAberta.className = 'info'; infoAberta = null; }
  var sobe = 0;
  if (linha > 0) { sobe = $('lista').offsetTop - 40; for (var q = 0; q < linha; q++) sobe += filas[q].bloco.firstChild.offsetHeight + 22 + filas[q].el.offsetHeight; }
  $('destaque').style.transform = $('lista').style.transform = 'translateY(' + -sobe + 'px)';
  var c0 = f0 && f0.itens[coluna], onde = linha > 0 && alvo ? alvo : capa;
  if (previa.parentNode !== onde) { semPrevia(); onde.appendChild(previa); }
  destacar(c0);
  var sinal = aba + ':' + (naNav ? navFoco : '-');
  if ($('nav').getAttribute('data-s') === sinal) return;
  $('nav').setAttribute('data-s', sinal); $('nav').innerHTML = '';
  ABAS.forEach(function (n, i) { var d = document.createElement('div'); d.textContent = n; d.className = (i === aba ? 'ativa' : '') + (naNav && i === navFoco ? ' foco' : ''); $('nav').appendChild(d); });
  $('nav').className = naNav ? 'aberto' : '';
};
window.addEventListener('keyup', function () { var f = document.querySelector('.apertado'); if (f) f.classList.remove('apertado'); }, true);
if (canais.length) montar();

// versão 6: layout da tela inicial da Tizen
var st6 = document.createElement('style');
st6.textContent = '#nav,body.vidro #nav,#nav.aberto{left:0;top:0;width:1920px;height:120px;padding:24px 60px;flex-direction:row;justify-content:flex-start;background:linear-gradient(#000b,transparent);box-shadow:none;transition:transform .5s}' +
  '#nav div,#nav.aberto div{height:72px;margin:0 6px;padding:0 22px;font-size:0;background:rgba(0,0,0,.35)}#nav div:before,#nav.aberto div:before{margin:0}#nav div.ativa{background:rgba(255,255,255,.22)}#nav div.foco{background:#fff}#nav.aberto div.foco{font-size:26px}#nav.aberto div.foco:before{margin-right:16px}' +
  '#nav div:nth-child(5){order:1}#nav div:nth-child(2){order:2}#nav div:nth-child(6){order:3}#nav div:nth-child(1){order:4;margin-left:auto}#nav div:nth-child(3){order:5}#nav div:nth-child(4){order:6}#nav div:nth-child(7){order:4}' +
  '#destaque{margin:0;height:700px;border-radius:0;padding:0 80px 50px;flex-direction:row;justify-content:flex-start;align-items:flex-end;background:linear-gradient(120deg,#4a1d8f,#171722 75%);overflow:hidden}' +
  '#destaque .capa{position:absolute;right:0;top:0;width:1244px;height:700px;border-radius:0}#destaque #previa{width:1244px;height:700px;border-radius:0}' +
  '#destaque .capa:after{content:"";position:absolute;left:0;top:0;width:100%;height:100%;background:linear-gradient(90deg,#2a1850,transparent 45%),linear-gradient(transparent 70%,#0f0f13)}' +
  '#destaque>div:last-child{position:relative;z-index:1}#dinfo{display:inline-block;margin-top:24px;padding:16px 36px;border-radius:40px;background:#fff;color:#111}' +
  '#lista{height:1080px;padding:0 0 0 68px}#busca{margin:140px 60px 0 80px;width:1760px}' +
  '.icones .cartao{flex:0 0 130px;height:130px;border-radius:40px;margin-right:22px}.icones .cartao span{display:none}.icones .cartao img{max-width:96px;max-height:76px;margin:0}';
document.head.appendChild(st6);
st6.disabled = !!cfg.antigo;

var secoes6 = secoes, montar6 = montar, focar6 = focar, antes6 = antes, ORDEM = [4, 1, 5, 0, 6, 2, 3];
secoes = function () {
  var s = secoes6();
  if (aba !== 0 || cfg.lista || cfg.antigo || !canais.length) return s;
  var vistos = porUrl(recentes).slice(0, 6), favs = porUrl(favoritos);
  return [['Reproduzindo', vistos.length ? vistos : canais.slice(0, 1)], ['Acesso rápido', favs.concat(canais.filter(function (c) { return c.logo && favs.indexOf(c) < 0; })).slice(0, 14)]].concat(s);
};
montar = function () {
  montar6();
  filas.forEach(function (f) { if (f.bloco.firstChild.textContent === 'Acesso rápido' && !cfg.lista && !cfg.antigo) { f.passo = 152; f.el.classList.add('icones'); } });
  focar();
};
focar = function () {
  focar6();
  $('nav').style.transform = linha > 0 && !naNav && !cfg.lista && !cfg.antigo ? 'translateY(-130px)' : '';
};
antes = function (e) {
  var k = e.keyCode;
  if (cfg.antigo || itensM || atual || escolhendo || document.activeElement === $('busca') || k < 37 || k > 40) return antes6(e);
  if (naNav) {
    var p = ORDEM.indexOf(navFoco);
    if (k === 37) navFoco = ORDEM[Math.max(0, p - 1)];
    else if (k === 39) navFoco = ORDEM[Math.min(6, p + 1)];
    else if (k === 40) { if (filas.length) naNav = false; else if (aba === 1) { naNav = false; $('busca').focus(); } }
  } else if (k === 38 && linha === 0 && (!cfg.lista || coluna === 0) && aba !== 1) { naNav = true; navFoco = aba; }
  else if (k === 37 && (cfg.lista ? linha === 0 : coluna === 0)) { e.preventDefault(); return true; }
  else return antes6(e);
  e.preventDefault(); focar(); return true;
};
if (canais.length) montar();

// versão 7: escolha de layout, lista de canais e filtro dos fora do ar
var todos = [], fora = ler3('fora', {}), testando = '';
Object.keys(fora).forEach(function (u) { if (Date.now() - fora[u] > 864e5) delete fora[u]; });
function filtrar() { canais = todos.filter(function (c) { return cfg.teste === false || !fora[c.url]; }); }
var ler7 = ler;
ler = function (t) { todos = ler7(t); filtrar(); setTimeout(verificar, 4000); return canais.length ? canais : (canais = todos); };

// abre a lista de reprodução de cada canal, 3 por vez
function verificar() {
  if (cfg.teste === false) return;
  var fila = todos.filter(function (c) { return /\.m3u8/i.test(c.url) && !fora[c.url]; }), total = fila.length, feitos = 0, bons = 0, ruins = [];
  function proximo() {
    if (atual || Date.now() - ultimaTecla < 5000) return setTimeout(proximo, 5000);
    var c = fila.shift(); if (!c) return;
    var x = new XMLHttpRequest();
    x.open('GET', c.url); x.timeout = 12000;
    x.onloadend = function () {
      if (x.status === 200 && x.responseText.indexOf('#EXTM3U') >= 0) bons++; else ruins.push(c.url);
      testando = ++feitos < total ? ' (testando ' + feitos + '/' + total + ')' : '';
      // sem nenhum canal bom, o problema é a internet: não esconde nada
      if (feitos === total && bons) {
        ruins.forEach(function (u) { fora[u] = Date.now(); }); guardarBase('fora', fora); filtrar();
        if (!atual && !itensM && !escolhendo && aba !== 1) montar();
      }
      proximo();
    };
    x.send();
  }
  proximo();
}
var avisar7 = avisar;
avisar = function (s, fixo) {
  if (s.indexOf('Este canal') === 0 && atual && tentou === atual.url) { fora[atual.url] = Date.now(); guardarBase('fora', fora); filtrar(); }
  avisar7(s, fixo);
};

function listaCanais() {
  var l = canais.slice().sort(function (a, b) { return a.nome.localeCompare(b.nome); });
  menu('Todos os canais', l.map(function (c) { return [c.nome, function () { sairMenu(); tocar(c); }]; }).concat([['Fechar', sairMenu]]), l.length + ' canais. ← → pulam 10.');
}
var antes7 = antes;
antes = function (e) {
  var k = e.keyCode;
  if (itensM && tituloM === 'Todos os canais' && (k === 37 || k === 39)) {
    mf = Math.max(0, Math.min(itensM.length - 1, mf + (k === 37 ? -10 : 10))); pintar(); e.preventDefault(); return true;
  }
  return antes7(e);
};
// versão 8: atualização rápida pela API do GitHub, sem o cache de 5 minutos
var VERSAO = 16;
function procurar(avisa) {
  if (!avisa && cfg.auto === false) return;
  var x = new XMLHttpRequest();
  x.open('GET', 'https://api.github.com/repos/oto16/Tv-aberta/contents/tv.js?ref=main');
  x.setRequestHeader('Accept', 'application/vnd.github.raw'); x.timeout = 10000;
  var diz = function (t) { if (avisa) menu('Atualização', [['Fechar', sairMenu]], t); };
  x.onload = function () {
    var m = /^\/\/ versao: (\d+)/.exec(x.responseText), v = m ? +m[1] : 0;
    if (x.status !== 200 || !v) return diz('O GitHub não respondeu. Tente mais tarde.');
    if (v <= VERSAO || v === ler3('ruim', 0)) return diz('Você já está na versão ' + VERSAO + '.');
    // não interrompe quem está assistindo ou usando um menu
    if (!avisa && (atual || (itensM && tituloM !== 'Bem-vindo à Aurora TV'))) return;
    try { localStorage.setItem('codigo', x.responseText); } catch (e) { return diz('Sem espaço para atualizar.'); }
    location.reload();
  };
  x.onerror = x.ontimeout = function () { diz('Sem conexão com o GitHub.'); };
  x.send();
}
procurar();
setInterval(procurar, 600000);
document.addEventListener('visibilitychange', function () { if (!document.hidden) procurar(); });

// versão 9: mais leve, player de streaming, ajustes em grade e teclas da TV
var st9 = document.createElement('style');
st9.textContent = '#destaque,#lista{transition:transform .22s ease-out;will-change:transform}.bloco,#dnome.troca,#dinfo.troca{animation:none}.trilho{transition:transform .2s ease-out}' +
 '.trilho .cartao{transition:transform .12s}.trilho .foco{box-shadow:none}.info{transition:none}' +
 '#osd{height:1080px;padding:0;background:linear-gradient(#000c,transparent 25%,transparent 50%,#000e);animation:none}#onome{position:absolute;left:80px;top:60px}#oinfo{position:absolute;left:80px;top:130px}' +
 '#aviso{bottom:300px}#barra{position:absolute;left:80px;right:260px;bottom:220px;height:8px;background:#e50914}#barra:after{content:"● AO VIVO";white-space:nowrap;position:absolute;left:100%;top:-13px;margin-left:30px;font-size:26px}' +
 '#obts{position:absolute;left:80px;bottom:80px}#obts div{background:none;font-size:30px;padding:20px 30px}#obts div.foco{background:#fff}' +
 '#caixa.grade{width:1500px;display:flex;flex-wrap:wrap;justify-content:center}#caixa.grade h2{width:100%;font-size:44px}#caixa.grade p{display:none}' +
 '#caixa.grade div{width:320px;height:210px;margin:10px;padding:16px;box-sizing:border-box;background:#2a2a34;border-radius:28px;text-align:center;font-size:25px}#caixa.grade div.foco{background:#fff}#caixa.grade b{display:block;font-size:66px;line-height:96px}#caixa.grade small{display:block;opacity:.6}';
document.head.appendChild(st9);
var barra = document.createElement('div'); barra.id = 'barra'; $('osd').appendChild(barra);

mostrar = function () {
  clearTimeout(sumir); var itens = vizinhos();
  $('aviso').style.display = 'none'; $('osd').style.display = 'block';
  $('onome').textContent = atual.nome; $('oinfo').textContent = atual.grupo + qualidade() + (modo === 'botoes' ? '   ·   ↓ Mais canais' : '');
  if (modo === 'botoes') botoes($('obts'), ['⏮', pausado ? '▶' : '❚❚', '⏭', favoritos.indexOf(atual.url) >= 0 ? '★ Favorito' : '☆ Favoritar', cheio ? '⤡ Ajustar' : '⤢ Preencher', '💬 Áudio e legendas'], bt);
  else {
    botoes($('obts'), [0, 1, 2, 3, 4].map(function (i) { return itens[(vz + i) % itens.length].nome.slice(0, 18); }), 0);
  }
  if (!pausado) sumir = setTimeout(esconder, 5000);
};

// ajustes em grade com ícones
var abrirMenu = menu, pintar9 = pintar;
pintar = function () {
  var c = $('caixa'); c.className = tituloM === 'Configurações' ? 'grade' : '';
  if (!c.className) return pintar9();
  c.innerHTML = '<h2>Configurações</h2>';
  itensM.forEach(function (it, i) { var d = document.createElement('div'); d.innerHTML = '<b>' + it[2] + '</b>' + it[0] + '<small>' + it[3] + '</small>'; if (i === mf) d.className = 'foco'; c.appendChild(d); });
  mn.style.display = 'flex';
};
ajustes = function (f) {
  var liga = function (k, i, depois) { return function () { cfg[k] = !cfg[k]; salvar(); if (depois) depois(); ajustes(i); }; };
  var sim = function (v) { return v ? 'Ligado' : 'Desligado'; };
  var tela = function () { st6.disabled = !!cfg.antigo; document.body.classList.toggle('vidro', !!cfg.vidro); $('nav').style.transform = ''; linha = coluna = 0; montar(); };
  abrirMenu('Configurações', [
    ['Exibição', liga('lista', 0, tela), '☰', cfg.lista ? 'Lista' : 'Blocos'],
    ['Recursos', function () { recursos(0); }, '✦', 'Ligar ou desligar'],
    ['Prévia', liga('previa', 2), '▶', sim(cfg.previa)],
    ['Preencher tela', liga('preencher', 3), '⤢', sim(cfg.preencher)],
    ['Qualidade', liga('info', 4), 'ⓘ', sim(cfg.info)],
    ['Controle dos pais', function () {
      if (cfg.pin) comPin(function () { cfg.pin = ''; bloq = []; salvar(); ajustes(5); });
      else pedirPin('Novo PIN', function (p) { cfg.pin = p; salvar(); ajustes(5); });
    }, '🔒', sim(cfg.pin)],
    ['Perfil', renomear, '☺', perfis[perfil]],
    ['Atualizar', function () { menu('Procurando...', [['Fechar', sairMenu]]); procurar(true); }, '↻', 'Versão ' + VERSAO],
    ['Canais ocultos', function () { fora = {}; guardarBase('fora', fora); filtrar(); montar(); ajustes(8); }, '👁', Object.keys(fora).length + ' · mostrar'],
    ['Fechar', sairMenu, '✕', '']
  ], '', typeof f === 'number' ? f : 0);
};

// lista salva na TV: abre na hora e só redesenha se mudar
var guardada = ler3('m3u', ''), montar9 = montar;
var ler9 = ler;
ler = function (t) { try { localStorage.setItem('m3u', JSON.stringify(t)); } catch (e) {} if (t === guardada && canais.length) { montar = function () { montar = montar9; }; return canais; } return ler9(t); };
if (guardada) { canais = ler9(guardada); montar(); }
// logos ficam na memória; o teste de canais roda uma vez por dia
var logos = {};
function aquecer() { canais.slice(0, 80).forEach(function (c) { if (c.logo && !logos[c.logo]) { logos[c.logo] = new Image(); logos[c.logo].src = c.logo; } }); }
setTimeout(aquecer, 2000);
var verificar9 = verificar;
verificar = function () { if (Date.now() - ler3('testado', 0) < 864e5 || atual) return; guardarBase('testado', Date.now()); verificar9(); };

// recursos da TV: números, teclas coloridas, info e tela sempre ligada
function tela(ligada) { try { webapis.appcommon.setScreenSaver(webapis.appcommon.AppCommonScreenSaverState[ligada ? 'SCREEN_SAVER_ON' : 'SCREEN_SAVER_OFF']); } catch (e) {} }
var tocar9 = tocar, fechar9 = fechar, digitado = '', espera;
tocar = function (c) { tela(false); tocar9(c); };
fechar = function () { tela(true); fechar9(); };
var antes9 = antes;
antes = function (e) {
  var k = e.keyCode;
  if (itensM && tituloM === 'Configurações' && k >= 37 && k <= 40) {
    var n = mf + (k === 37 ? -1 : k === 39 ? 1 : k === 38 ? -4 : 4);
    if (n >= 0 && n < itensM.length) { mf = n; pintar(); } e.preventDefault(); return true;
  }
  if (!itensM && !escolhendo && document.activeElement !== $('busca')) {
    if (k >= 48 && k <= 57) {
      digitado = (digitado + (k - 48)).slice(-3); clearTimeout(espera);
      if (atual) avisar('Canal ' + digitado);
      espera = setTimeout(function () { var c = canais[+digitado - 1]; digitado = ''; if (c) tocar(c); }, 1500); return true;
    }
    var c = atual || (filas[linha] && filas[linha].itens[coluna]);
    if (k === 403 && c) { var i = favoritos.indexOf(c.url); if (i < 0) favoritos.push(c.url); else favoritos.splice(i, 1); guardar('favoritos', favoritos); if (atual) mostrar(); else montar(); return true; }
    if (k === 404 && atual) { faixas(); return true; }
    if (k === 405 && c) { opcoesCanal(c); return true; }
    if (k === 406 || k === 10073) { if (atual) fechar(); listaCanais(); return true; }
    if ((k === 457 || k === 458) && atual) { bt = 1; mostrar(); return true; }
  }
  return antes9(e);
};
if (window.tizen && tizen.tvinputdevice) ['0','1','2','3','4','5','6','7','8','9','ColorF0Red','ColorF1Green','ColorF3Blue','Info','Guide','ChannelList'].forEach(function (n) { try { tizen.tvinputdevice.registerKey(n); } catch (e) {} });

// versão 10: fundo desfocado, ajustes no estilo One UI e canais fixados
var st10 = document.createElement('style');
st10.textContent = '#tela{position:relative;z-index:0;min-height:1080px}#fundo{position:fixed;left:0;top:0;width:1920px;height:1080px;z-index:-1;opacity:.75}' +
 '#destaque{background:none}#destaque .capa:after{display:none}#destaque .capa{-webkit-mask-image:linear-gradient(90deg,transparent,#000 45%),linear-gradient(#000 65%,transparent);-webkit-mask-composite:source-in}' +
 '#menu #caixa.grade{width:1920px;height:1080px;max-height:1080px;border-radius:0;box-sizing:border-box;padding:60px 110px!important;background:rgba(10,10,14,.94);border:0;align-content:flex-start;justify-content:flex-start}' +
 '#caixa.grade h2{font-size:64px;margin:0 0 50px 14px}#caixa.grade div{width:397px;height:236px;margin:14px;padding:28px 34px;text-align:left;border-radius:44px;background:#1c1c22;font-size:30px;font-weight:bold}' +
 '#caixa.grade b{width:92px;height:92px;line-height:92px;border-radius:32px;text-align:center;font-size:46px;margin-bottom:26px;color:#fff;background:#3e7bfa}#caixa.grade small{font-size:23px;font-weight:normal;margin-top:6px}' +
 '#caixa.grade div.foco{background:#fff;color:#111;transform:scale(1.05)}' +
 ['#3e7bfa', '#8b5cf6', '#14b8a6', '#f43f5e', '#f59e0b', '#06b6d4', '#ef4444', '#22c55e', '#eab308', '#3b82f6', '#a855f7', '#6b7280'].map(function (c, i) { return '#caixa.grade div:nth-of-type(' + (i + 1) + ') b{background:' + c + '}'; }).join('');
document.head.appendChild(st10);

// desfoque barato: o logo é desenhado bem pequeno e esticado pela TV
var fundo = document.createElement('canvas'), fundoUrl = '';
fundo.id = 'fundo'; fundo.width = 24; fundo.height = 14; $('tela').appendChild(fundo);
function pintarFundo(c) {
  if (!c || c.url === fundoUrl) return;
  fundoUrl = c.url;
  var g = fundo.getContext('2d');
  var desenhaBase = function () { var d = g.createLinearGradient(0, 0, 24, 14); d.addColorStop(0, '#3b1d78'); d.addColorStop(1, '#0f0f13'); g.fillStyle = d; g.fillRect(0, 0, 24, 14); };
  desenhaBase();
  if (!c.logo) return;
  var img = logos[c.logo] || (logos[c.logo] = new Image());
  var usar = function () { if (fundoUrl !== c.url || !img.width) return; desenhaBase(); g.globalAlpha = 0.85; g.drawImage(img, 2, 0, 22, 12); g.globalAlpha = 1; g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, 24, 14); };
  if (img.complete && img.width) usar(); else { img.addEventListener('load', usar); if (!img.src) img.src = c.logo; }
}
var destacar10 = destacar;
destacar = function (c) { pintarFundo(c); destacar10(c); };

// canais fixados ficam na primeira fileira, por perfil
var secoes10 = secoes;
secoes = function () {
  var s = secoes10(), fix = aba === 0 ? porUrl(lerChave('fixados')) : [];
  if (fix.length) s.unshift(['Fixados', fix]);
  return s;
};
var opcoes10 = opcoesCanal;
opcoesCanal = function (c) {
  opcoes10(c);
  var fix = lerChave('fixados'), i = fix.indexOf(c.url);
  itensM.splice(1, 0, [i < 0 ? '📌 Fixar na primeira linha' : '📌 Desafixar', function () {
    if (i < 0) fix.push(c.url); else fix.splice(i, 1);
    guardar('fixados', fix); sairMenu(); if (aba === 0) { linha = coluna = 0; montar(); }
  }]);
  pintar();
};
if (canais.length) montar();

// versão 11: correções de uso na TV
function vizinhos() {
  var f = filas[linha];
  return f && f.itens.indexOf(atual) >= 0 ? f.itens : canais.indexOf(atual) >= 0 ? canais : todos;
}
trocar = function (passo) { var l = vizinhos(); tocar(l[(l.indexOf(atual) + passo + l.length) % l.length]); };

// ícone de carregamento, limite de espera e reconexão
var st11 = document.createElement('style');
st11.textContent = '#gira{display:none;position:absolute;left:910px;top:490px;width:80px;height:80px;border:8px solid rgba(255,255,255,.2);border-top-color:#fff;border-radius:50%;animation:roda 1s linear infinite}@keyframes roda{to{transform:rotate(360deg)}}';
document.head.appendChild(st11);
var gira = document.createElement('div'); gira.id = 'gira'; $('player').appendChild(gira);
var limite, semRede = false;
function carregando(sim) {
  gira.style.display = sim ? 'block' : 'none'; clearTimeout(limite);
  if (sim) limite = setTimeout(function () { gira.style.display = 'none'; if (atual) avisar('Este canal demorou demais.', true); }, 25000);
}
var tocar11 = tocar;
tocar = function (c) {
  tocar11(c);
  if (atual !== c) return;
  carregando(true);
  if (av) try {
    av.setListener({
      onbufferingstart: function () { carregando(true); }, onbufferingcomplete: function () { carregando(false); },
      onstreamcompleted: function () { if (atual) tocar(atual); },
      onerror: function () { avisar('Este canal não abriu.'); },
      onsubtitlechange: function (d, t) { leg.textContent = t; }
    });
  } catch (e) {}
  else $('video').addEventListener('playing', function () { carregando(false); });
};
var avisar11 = avisar;
avisar = function (s, fixo) {
  if (atual && s === atual.nome) { carregando(false); tentou = ''; }
  if (s.indexOf('Este canal') === 0) {
    carregando(false);
    // sem internet, o canal não deve ser escondido
    if (semRede || navigator.onLine === false) return avisar11('Sem internet. Reconectando...', true);
  }
  avisar11(s, fixo);
};
var fechar11 = fechar;
fechar = function () { carregando(false); fechar11(); };
window.addEventListener('offline', function () { semRede = true; if (atual) avisar('Sem internet. Reconectando...', true); });
window.addEventListener('online', function () { semRede = false; if (atual) tocar(atual); });
document.addEventListener('visibilitychange', function () { if (document.hidden) { semPrevia(); clearTimeout(segurando); segurando = 0; } });

// Voltar: sobe para o começo, depois vai ao menu, depois pergunta antes de sair
var antes11 = antes;
antes = function (e) {
  if (e.keyCode === 10009 && !itensM && !atual && !escolhendo && document.activeElement !== $('busca')) {
    if (!naNav && linha > 0) { linha = coluna = 0; focar(); return true; }
    if (naNav && aba === 0) {
      menu('Sair da Aurora TV?', [['Continuar assistindo', sairMenu], ['Sair', function () { try { tizen.application.getCurrentApplication().exit(); } catch (x) { sairMenu(); } }]]);
      return true;
    }
  }
  return antes11(e);
};
// versão 12: recursos que podem ser desligados, desfoque suave e navegação rápida mais leve
// todo recurso novo entra nesta lista: chave em cfg, nome e o que refazer ao trocar
var RECURSOS = [['desfoque', 'Fundo desfocado'], ['anim', 'Animações'], ['previa', 'Prévia do canal'], 
  ['som', 'Som nas prévias'], ['botaosom', 'Botão de som sob a prévia'], ['fixos', 'Canais fixados'], ['teste', 'Esconder canais fora do ar'], ['auto', 'Atualização automática']];
function ligado(k) { return k === 'vidro' || k === 'previa' || k === 'som' ? !!cfg[k] : cfg[k] !== false; }
function aplicar() {
  document.body.classList.toggle('semanim', !ligado('anim'));
  document.body.classList.toggle('vidro', ligado('vidro'));
  fundo.style.display = ligado('desfoque') ? '' : 'none';
}
function recursos(i) {
  abrirMenu('Recursos', RECURSOS.map(function (r, n) {
    return [r[1] + ': ' + (ligado(r[0]) ? 'Ligado' : 'Desligado'), function () {
      cfg[r[0]] = !ligado(r[0]); salvar(); aplicar(); fundoUrl = '';
      if (todos.length) filtrar();
      linha = coluna = 0; montar(); recursos(n);
    }];
  }).concat([['Voltar', function () { ajustes(1); }]]), '', i);
}
var st12 = document.createElement('style');
st12.textContent = '#fundo{opacity:1}body.semanim *:not(#gira),body.rapido #tela *{transition:none!important;animation:none!important}';
document.head.appendChild(st12);

// desfoque: o logo passa por ampliações em etapas, que apagam o contorno sem pesar na TV
fundo.width = 480; fundo.height = 270;
var etapas = [[8, 5], [32, 18], [120, 68]].map(function (t) { var c = document.createElement('canvas'); c.width = t[0]; c.height = t[1]; return c; });
function degrade(g, x, y, paradas) {
  var d = g.createLinearGradient(0, 0, x, y);
  paradas.forEach(function (p) { d.addColorStop(p[0], p[1]); });
  g.fillStyle = d; g.fillRect(0, 0, 480, 270);
}
pintarFundo = function (c) {
  if (!ligado('desfoque') || !c || c.url === fundoUrl) return;
  fundoUrl = c.url;
  var img = c.logo && (logos[c.logo] || (logos[c.logo] = new Image()));
  var pintarJa = function () {
    if (fundoUrl !== c.url) return;
    var a = etapas[0].getContext('2d');
    var base = a.createLinearGradient(0, 0, 8, 5); base.addColorStop(0, '#4527a0'); base.addColorStop(1, '#14324f');
    a.fillStyle = base; a.fillRect(0, 0, 8, 5);
    if (img && img.width) { a.globalAlpha = 0.6; a.drawImage(img, 1, 0, 7, 5); a.globalAlpha = 1; }
    for (var i = 1; i < etapas.length; i++) etapas[i].getContext('2d').drawImage(etapas[i - 1], 0, 0, etapas[i].width, etapas[i].height);
    var g = fundo.getContext('2d');
    g.drawImage(etapas[2], 0, 0, 480, 270);
    degrade(g, 480, 0, [[0, 'rgba(12,10,24,.75)'], [0.7, 'rgba(12,10,24,.15)']]);
    degrade(g, 0, 270, [[0.3, 'rgba(12,10,24,0)'], [1, 'rgba(12,10,24,.9)']]);
  };
  pintarJa();
  if (img && !img.width) { img.addEventListener('load', pintarJa); if (!img.src) img.src = c.logo; }
};

var secoes12 = secoes;
secoes = function () { return secoes12().filter(function (s) { return ligado('fixos') || s[0] !== 'Fixados'; }); };
var opcoes12 = opcoesCanal;
opcoesCanal = function (c) {
  opcoes12(c);
  if (!ligado('fixos')) { itensM = itensM.filter(function (i) { return i[0].indexOf('📌') !== 0; }); pintar(); }
};

// passando rápido, só o foco anda; destaque, fundo e prévia esperam você parar
var ultima = 0, rapido = false, espera12;
var destacar12 = destacar;
destacar = function (c) {
  clearTimeout(espera12);
  if (!rapido) return destacar12(c);
  semPrevia();
  espera12 = setTimeout(function () { rapido = false; document.body.classList.remove('rapido'); destacar12(c); }, 250);
};
var antes12 = antes;
antes = function (e) {
  var k = e.keyCode;
  if (!atual && !itensM && !escolhendo && k >= 37 && k <= 40) {
    var agora = Date.now();
    // com a seta segurada, limita a velocidade para a TV acompanhar
    if (e.repeat && agora - ultima < 130) { e.preventDefault(); return true; }
    rapido = agora - ultima < 350; ultima = agora;
    document.body.classList.toggle('rapido', rapido);
  } else rapido = false;
  return antes12(e);
};
// botão de som sob a prévia: na primeira fileira, ↑ chega nele; nas outras, tecla verde
var bsom = document.createElement('div'), noSom = false;
bsom.id = 'som';
var st13 = document.createElement('style');
st13.textContent = '#som{display:inline-block;margin-top:14px;padding:14px 28px;border-radius:36px;background:rgba(0,0,0,.65);font-size:24px;border:3px solid transparent}#som.foco{background:#fff;color:#000}' +
  '#destaque #som.canto{position:absolute;right:70px;top:656px;margin:0}.info.ver{height:165px}body.nosom .trilho .foco{transform:none;border-color:transparent}';
document.head.appendChild(st13);
function temSom() { return ligado('botaosom') && ligado('previa') && !cfg.lista && aba !== 1 && !!filas[linha]; }
function pintarSom() {
  if (linha > 0 || naNav || !temSom()) noSom = false;
  document.body.classList.toggle('nosom', noSom);
  if (!temSom()) { if (bsom.parentNode) bsom.parentNode.removeChild(bsom); return; }
  bsom.textContent = (cfg.som ? '🔊 Som ligado' : '🔇 Som desligado') + (noSom ? ' • OK' : linha ? ' • tecla verde' : ' • ↑');
  bsom.className = (noSom ? 'foco' : '') + (!linha && !cfg.antigo ? ' canto' : '');
  bsom.style.marginLeft = linha ? Math.min(coluna, 3) * 334 + 'px' : '';
  var onde = linha ? filas[linha].info : $('destaque');
  if (linha) onde.appendChild(bsom);
  else if (cfg.antigo) $('dinfo').parentNode.insertBefore(bsom, $('dinfo').nextSibling);
  else onde.appendChild(bsom);
}
function alternarSom() { cfg.som = !cfg.som; salvar(); $('previa').muted = !cfg.som; pintarSom(); }
var focar13 = focar;
focar = function () { focar13(); pintarSom(); };
var antes13 = antes;
antes = function (e) {
  var k = e.keyCode, usou = false;
  if (!atual && !itensM && !escolhendo && document.activeElement !== $('busca') && temSom()) {
    if (k === 404) { alternarSom(); usou = true; }
    else if (noSom) {
      usou = [13, 37, 38, 39, 40, 10009].indexOf(k) >= 0;
      if (k === 13 && !e.repeat) alternarSom();
      else if (k === 38) { noSom = false; naNav = true; navFoco = aba; focar(); }
      else if (k === 40 || k === 10009) { noSom = false; focar(); }
    } else if (k === 38 && !linha && !naNav) { noSom = true; pintarSom(); usou = true; }
  }
  if (usou) { e.preventDefault(); return true; }
  return antes13(e);
};
// versão 13: o vídeo da TV ignora máscara e esfumado, então a prévia vira uma janela com moldura e o botão fica fora dela
var st14 = document.createElement('style');
st14.textContent = 'body:not(.antigo) #destaque .capa{right:70px;top:130px;width:896px;height:504px;-webkit-mask-image:none}body:not(.antigo) #destaque #previa{width:896px;height:504px}' +
  'body:not(.antigo) #destaque .capa.tocando{box-shadow:0 0 0 4px rgba(255,255,255,.55),0 24px 60px rgba(0,0,0,.6)}';
document.head.appendChild(st14);
var aplicar13 = aplicar;
aplicar = function () { aplicar13(); document.body.classList.toggle('antigo', !!cfg.antigo); };
var focar14 = focar;
focar = function () { document.body.classList.toggle('antigo', !!cfg.antigo); focar14(); };
aplicar();
fundoUrl = '';
if (canais.length) montar();
// versão 14: guia de programação, a mesma fonte da versão Android
var GUIA_URL = 'https://marcelinollima.github.io/tv-guia-br/guia.xml';
var guia = ler3('guia', { t: 0, c: {} }), baixandoGuia = false;
if (guia.v !== 2) guia.t = 0;
RECURSOS.push(['guia', 'Guia de programação']);
function chaveGuia(s) { return String(s || '').split('@')[0].replace(/\s*[(\[].*/, '').trim().toLowerCase(); }
function semCodigo(s) {
  return s.replace(/<!\[CDATA\[|\]\]>/g, '').replace(/&#(\d+);/g, function (m, n) { return String.fromCharCode(+n); })
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
}
function dataGuia(s) {
  var m = /^(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)(\d\d)\s*([+-])?(\d\d)?(\d\d)?/.exec(s || '');
  if (!m) return 0;
  var fuso = m[7] ? (m[7] === '-' ? -1 : 1) * (m[8] * 60 + +m[9]) : 0;
  return Date.UTC(m[1], m[2] - 1, m[3], m[4], m[5], m[6]) - fuso * 60000;
}
// lê o XML em pedaços, para a tela não parar
function lerGuia(xml, pronto) {
  var mapa = {}, nomes = [], agora = Date.now(), m;
  var rc = /<channel id="([^"]*)"[^>]*>([\s\S]*?)<\/channel>/g, rp = /<programme ([^>]*)>([\s\S]*?)<\/programme>/g;
  while ((m = rc.exec(xml))) {
    var n = /<display-name[^>]*>([\s\S]*?)<\/display-name>/.exec(m[2]);
    if (n) nomes.push([chaveGuia(semCodigo(n[1])), chaveGuia(semCodigo(m[1]))]);
  }
  (function parte() {
    if (atual || Date.now() - ultimaTecla < 3000) return setTimeout(parte, 1000);
    for (var i = 0; i < 120; i++) {
      var p = rp.exec(xml);
      if (!p) {
        Object.keys(mapa).forEach(function (k) { mapa[k].sort(function (a, b) { return a[0] - b[0]; }); });
        nomes.forEach(function (n) { if (mapa[n[1]] && !mapa[n[0]]) mapa[n[0]] = mapa[n[1]]; });
        return pronto(mapa);
      }
      var ini = /start="([^"]*)"/.exec(p[1]), fim = /stop="([^"]*)"/.exec(p[1]), canal = /channel="([^"]*)"/.exec(p[1]), t = /<title[^>]*>([\s\S]*?)<\/title>/.exec(p[2]);
      if (!ini || !fim || !canal || !t) continue;
      var a = dataGuia(ini[1]), z = dataGuia(fim[1]);
      if (z <= agora || a > agora + 864e5) continue;
      var k = chaveGuia(semCodigo(canal[1]));
      var v = /<value>([^<]*)<\/value>/.exec(p[2]);
      v = v ? v[1].replace(/^\s*A(?=\d)|anos|\+|\s/gi, '').toUpperCase() : '';
      (mapa[k] || (mapa[k] = [])).push([a, z, semCodigo(t[1]).slice(0, 70), /^(L|AL|6|10|12|14|16|18)$/.test(v) ? v : '']);
    }
    setTimeout(parte, 30);
  })();
}
function baixarGuia() {
  if (!ligado('guia') || baixandoGuia || atual || Date.now() - ultimaTecla < 5000 || Date.now() - guia.t < 6 * 36e5) return;
  baixandoGuia = true;
  var x = new XMLHttpRequest();
  x.open('GET', GUIA_URL); x.timeout = 60000;
  x.onload = function () {
    if (x.status !== 200) { baixandoGuia = false; return; }
    lerGuia(x.responseText, function (mapa) {
      baixandoGuia = false;
      if (!Object.keys(mapa).length) return;
      guia = { v: 2, t: Date.now(), c: mapa };
      try { localStorage.setItem('guia', JSON.stringify(guia)); } catch (e) {}
      if (!atual && !itensM && !escolhendo && aba !== 1 && filas.length) { pvUrl = ''; focar(); }
    });
  };
  x.onerror = x.ontimeout = function () { baixandoGuia = false; };
  x.send();
}
function programas(c) {
  if (!ligado('guia') || !c) return [];
  var l = guia.c[chaveGuia(c.id)] || guia.c[chaveGuia(c.nome)] || [], agora = Date.now();
  return l.filter(function (p) { return p[1] > agora; });
}
function hora(t) { var d = new Date(t); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
function noAr(c) { var p = programas(c)[0]; return p && p[0] <= Date.now() ? p : null; }
function programacao(c) {
  var l = programas(c).slice(0, 30);
  abrirMenu(c.nome, l.map(function (p) { return [(p[0] <= Date.now() ? '● ' : '') + hora(p[0]) + '  ' + p[2], function () {}]; }).concat([['Fechar', sairMenu]]),
    l.length ? 'Programação das próximas horas' : 'Sem programação disponível para este canal.');
}
var destacarBase15 = destacarBase;
destacarBase = function (c) {
  destacarBase15(c);
  var p = noAr(c);
  if (p) $('dinfo').textContent = c.grupo + ' • Agora: ' + p[2].slice(0, 45) + ' (até ' + hora(p[1]) + ')';
};
var focar15 = focar;
focar = function () {
  focar15();
  var f = filas[linha], p = linha > 0 && f && noAr(f.itens[coluna]);
  if (p && f.info && f.info.lastChild && f.info.lastChild.tagName === 'SMALL') f.info.lastChild.textContent = 'Agora: ' + p[2] + ' (até ' + hora(p[1]) + ')';
  else if (p && f.info) { var sm = f.info.querySelector('small'); if (sm) sm.textContent = 'Agora: ' + p[2] + ' (até ' + hora(p[1]) + ')'; }
};
var mostrar15 = mostrar;
mostrar = function () {
  mostrar15();
  var l = programas(atual), p = noAr(atual);
  if (p) $('oinfo').textContent = 'Agora: ' + p[2] + ' (até ' + hora(p[1]) + ')' + (l[1] ? '   ·   A seguir: ' + l[1][2].slice(0, 40) : '');
};
var lista15 = listaCanais;
listaCanais = function () {
  lista15();
  var l = canais.slice().sort(function (a, b) { return a.nome.localeCompare(b.nome); });
  l.forEach(function (c, i) { var p = noAr(c); if (p) itensM[i][0] = c.nome + '  —  ' + p[2]; });
  pintar();
};
var opcoes15 = opcoesCanal;
opcoesCanal = function (c) {
  opcoes15(c);
  if (ligado('guia')) { itensM.splice(1, 0, ['📅 Programação', function () { programacao(c); }]); pintar(); }
};
var st15 = document.createElement('style');
st15.textContent = '#caixa:not(.grade){width:1200px}#caixa:not(.grade) div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}';
document.head.appendChild(st15);
var antes15 = antes;
antes = function (e) {
  var c = atual || (filas[linha] && filas[linha].itens[coluna]);
  if (e.keyCode === 458 && !itensM && !escolhendo && c && ligado('guia')) { programacao(c); e.preventDefault(); return true; }
  return antes15(e);
};
var aplicar15 = aplicar;
aplicar = function () { aplicar15(); baixarGuia(); };
setTimeout(baixarGuia, 15000);
setInterval(baixarGuia, 60000);
// versão 16: lembretes, classificação indicativa e avatar nos perfis
RECURSOS.push(['lembretes', 'Lembretes de programas'], ['classificacao', 'Filtro por classificação'], ['avatar', 'Avatar nos perfis']);
function barrado(c) {
  if (!ligado('classificacao') || !cfg.idade) return false;
  var p = noAr(c);
  return !!p && +p[3] > cfg.idade;
}
var liberado = '', tocar16 = tocar;
tocar = function (c) {
  if (c && liberado !== c.url && barrado(c)) {
    if (cfg.pin) return comPin(function () { liberado = c.url; tocar(c); });
    return menu('Acima da classificação', [['Fechar', sairMenu]], 'Crie um PIN dos pais em Ajustes para liberar.');
  }
  tocar16(c);
};

var lembretes = ler3('lembretes', []);
function guardarLembretes() { guardarBase('lembretes', lembretes); }
function achar(c, p) { for (var i = 0; i < lembretes.length; i++) if (lembretes[i].u === c.url && lembretes[i].a === p[0]) return i; return -1; }
programacao = function (c, foco) {
  var l = programas(c).slice(0, 30), usa = ligado('lembretes');
  abrirMenu(c.nome, l.map(function (p, n) {
    var marca = p[0] <= Date.now() ? '● ' : usa && achar(c, p) >= 0 ? '⏰ ' : '';
    return [marca + hora(p[0]) + '  ' + p[2] + (p[3] ? '  [' + p[3] + ']' : ''), function () {
      if (!usa || p[0] <= Date.now()) return;
      var i = achar(c, p);
      if (i < 0) lembretes.push({ u: c.url, n: p[2], a: p[0] }); else lembretes.splice(i, 1);
      guardarLembretes(); programacao(c, n);
    }];
  }).concat([['Fechar', sairMenu]]), !l.length ? 'Sem programação disponível para este canal.' : usa ? 'OK num programa futuro cria ou apaga o lembrete (com o app aberto).' : 'Programação das próximas horas', foco || 0);
};
setInterval(function () {
  if (!ligado('lembretes') || itensM || escolhendo) return;
  var agora = Date.now(), antes = lembretes.length;
  lembretes = lembretes.filter(function (l) { return agora - l.a < 6e5; });
  if (lembretes.length !== antes) guardarLembretes();
  lembretes.some(function (l, i) {
    if (l.a - agora > 60000) return false;
    var c = porUrl([l.u])[0];
    lembretes.splice(i, 1); guardarLembretes();
    if (c) menu('Vai começar: ' + l.n, [['Assistir ' + c.nome, function () { sairMenu(); tocar(c); }], ['Agora não', sairMenu]]);
    return true;
  });
}, 15000);

var AVATARES = ['🙂', '😎', '🦊', '🐱', '🐶', '🦁', '🚀', '⚽', '🎮', '🌟'], avatares = ler3('avatares', {});
var opcoes16 = opcoes;
opcoes = function () {
  return opcoes16().map(function (n, i) { return ligado('avatar') && i < perfis.length ? (avatares[i] || AVATARES[0]) + ' ' + n : n; });
};
var ajustes16 = ajustes;
ajustes = function (f) {
  ajustes16(f);
  var extra = [], pos = itensM.length - 1;
  if (cfg.pin && cfg.idade) itensM.forEach(function (it) {
    if (it[0] === 'Recursos') { var abrir = it[1]; it[1] = function () { comPin(abrir); }; }
  });
  if (ligado('classificacao')) {
    var n = pos + extra.length;
    extra.push(['Classificação', function () {
      comPin(function () { var v = [0, 10, 12, 14, 16]; cfg.idade = v[(v.indexOf(cfg.idade || 0) + 1) % v.length]; liberado = ''; salvar(); ajustes(n); });
    }, '🔞', cfg.idade ? 'Até ' + cfg.idade + ' anos' : 'Sem limite']);
  }
  if (ligado('avatar')) {
    var m = pos + extra.length;
    extra.push(['Avatar', function () {
      avatares[perfil] = AVATARES[(AVATARES.indexOf(avatares[perfil] || AVATARES[0]) + 1) % AVATARES.length];
      guardarBase('avatares', avatares); ajustes(m);
    }, avatares[perfil] || AVATARES[0], 'OK troca']);
  }
  Array.prototype.splice.apply(itensM, [pos, 0].concat(extra));
  if (typeof f === 'number') mf = Math.min(f, itensM.length - 1);
  pintar();
};
if (escolhendo) botoes($('pbts'), opcoes(), pf);
window.appOk && window.appOk();
