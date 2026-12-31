// versao: 2
(function(){var s=document.createElement('style');s.textContent="\nhtml,body{margin:0;width:1920px;height:1080px;overflow:hidden;background:#0f0f13;color:#fff;font-family:sans-serif}\n#topo{display:flex;align-items:center;padding:28px 70px 12px}\n#topo img{width:56px;height:56px;border-radius:18px;margin-right:18px}\n#topo b{font-size:36px}\n#dica{margin-left:auto;color:#8a8a94;font-size:22px}\n#destaque{height:250px;margin:0 60px;border-radius:36px;background:linear-gradient(110deg,#3b2270,#1b1b25 70%);display:flex;align-items:center;padding:0 60px}\n#destaque .capa{width:320px;height:160px;display:flex;align-items:center;justify-content:center;margin-right:50px}\n#destaque img{max-width:320px;max-height:160px}\n#dnome{font-size:52px;font-weight:bold}\n#dinfo{font-size:26px;color:#b9b4cc;margin-top:12px}\n#busca{display:none;width:1800px;margin:20px 60px 0;box-sizing:border-box;padding:18px 36px;font-size:30px;border-radius:44px;border:3px solid transparent;background:#22222a;color:#fff;outline:none}\n#busca:focus{border-color:#fff}\n#lista{height:700px;overflow:hidden;padding:0 60px}\nh2{margin:18px 0 4px 10px;font-size:28px}\n.fila{display:flex;overflow:hidden;padding:12px}\n.cartao{flex:0 0 270px;height:165px;margin-right:22px;background:#1d1d25;border-radius:28px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font-size:21px;border:3px solid transparent;box-sizing:border-box;transition:transform .15s}\n.cartao img{max-width:170px;max-height:80px;margin-bottom:12px}\n.cartao span{width:240px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.foco{border-color:#fff;background:#2d2550;transform:scale(1.08)}\n#nav{position:fixed;left:560px;bottom:30px;width:800px;display:flex;padding:10px;border-radius:60px;background:rgba(32,32,42,.94);border:1px solid rgba(255,255,255,.18);box-shadow:0 12px 40px #000}\n#nav div{flex:1;text-align:center;padding:18px 0;font-size:25px;border-radius:44px;color:#aaaab4}\n#nav .ativa{background:rgba(139,92,246,.4);color:#fff}\n#nav .foco{background:#fff;color:#000;transform:none}\nobject,video{position:absolute;left:0;top:0;width:1920px;height:1080px}\n#player{display:none;position:fixed;left:0;top:0;width:1920px;height:1080px}\n#aviso{position:absolute;left:60px;bottom:60px;padding:20px 36px;border-radius:40px;background:rgba(28,28,36,.85);font-size:30px;z-index:2}\nbody.tocando{background:transparent}\nbody.tocando #tela{display:none}\nbody.tocando #player{display:block}\n#nav{left:460px;width:1000px}\n#previa{display:none;position:static;width:320px;height:180px;object-fit:cover;border-radius:24px}\n#osd{display:none;position:absolute;left:0;bottom:0;width:1920px;box-sizing:border-box;padding:180px 80px 50px;background:linear-gradient(transparent,#000 75%);z-index:3}\n#osd h1{margin:0;font-size:52px}#osd p{font-size:26px;color:#ccc}\n.bts{display:flex}.bts div{padding:18px 34px;margin-right:18px;border-radius:44px;background:rgba(255,255,255,.16);font-size:28px}\n.bts div.foco{background:#fff;color:#000}\n#perfis{display:none;position:fixed;left:0;top:0;width:1920px;height:1080px;background:#0f0f13;z-index:9;flex-direction:column;align-items:center;justify-content:center}\n#perfis .bts div{width:220px;height:220px;padding:0;display:flex;align-items:center;justify-content:center;text-align:center}";document.head.appendChild(s);document.body.innerHTML="\n<div id=\"tela\">\n  <div id=\"topo\"><img src=\"icon.png\" alt=\"\"><b>Aurora TV</b><div id=\"dica\">OK: assistir &nbsp;\u2022&nbsp; Amarelo: favoritar &nbsp;\u2022&nbsp; Voltar: menu</div></div>\n  <div id=\"destaque\"><div class=\"capa\"><video id=\"previa\" muted></video><img id=\"dlogo\" alt=\"\"></div><div><div id=\"dnome\"></div><div id=\"dinfo\"></div></div></div>\n  <input id=\"busca\" type=\"text\" placeholder=\"Buscar canal\">\n  <div id=\"lista\">Carregando canais...</div>\n  <div id=\"nav\"></div>\n</div>\n<div id=\"player\">\n  <object id=\"av\" type=\"application/avplayer\"></object>\n  <video id=\"video\" autoplay></video>\n  <div id=\"aviso\"></div><div id=\"osd\"><h1 id=\"onome\"></h1><p id=\"oinfo\"></p><div class=\"bts\" id=\"obts\"></div></div>\n</div>\n<div id=\"perfis\"><h1>Quem est\u00e1 assistindo?</h1><div class=\"bts\" id=\"pbts\"></div></div>";})();
var LISTA = 'https://iptv-org.github.io/iptv/countries/br.m3u';
var av = window.webapis && webapis.avplay;
var canais = [], filas = [], linha = 0, coluna = 0, atual = null, relogio;
var $ = function (id) { return document.getElementById(id); };
var favoritos = [];
try { favoritos = JSON.parse(localStorage.getItem('favoritos')) || []; } catch (e) {}

var ABAS = ['Início', 'Buscar', 'Favoritos', 'Recentes', 'Perfis'];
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
      c = { nome: curto(l.slice(l.lastIndexOf(',') + 1)), logo: logo ? logo[1] : '', grupo: CATEGORIAS[g] || g };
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
    $('lista').textContent = 'Falha ao carregar. Tentando de novo...';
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
  var v = $('previa'); v.pause(); v.removeAttribute('src'); v.load(); v.style.display = 'none';
}
var destacarBase = destacar;
destacar = function (c) {
  if (c && c.url === pvUrl) return;
  semPrevia(); destacarBase(c);
  if (!c || atual || escolhendo || naNav || aba === 1) return;
  pvUrl = c.url;
  pvTempo = setTimeout(function () {
    var v = $('previa'); v.muted = true;
    v.onplaying = function () { v.style.display = 'block'; $('dlogo').style.display = 'none'; };
    v.src = c.url; var p = v.play(); if (p) p.catch(function () {});
  }, 1500);
};

// controles do player no estilo streaming
var bt = 1, pausado = false, cheio = false, sumir, modo = 'botoes', vz = 0;
function mostrar() {
  clearTimeout(sumir);
  var itens = filas[linha].itens;
  $('aviso').style.display = 'none'; $('osd').style.display = 'block';
  $('onome').textContent = atual.nome;
  $('oinfo').textContent = '● Ao vivo   ' + atual.grupo + (modo === 'botoes' ? '   ↓ mais canais' : '');
  if (modo === 'botoes') botoes($('obts'), ['Anterior', pausado ? 'Continuar' : 'Pausar', 'Próximo',
    favoritos.indexOf(atual.url) >= 0 ? '★ Favorito' : '☆ Favoritar', cheio ? 'Ajustar' : 'Preencher'], bt);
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
  if (bt === 0) trocar(-1);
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
    var aberto = $('osd').style.display === 'block', n = filas[linha].itens.length;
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
      else if (k === 13) { coluna = vz; tocar(filas[linha].itens[vz]); return e.stopImmediatePropagation(); }
      mostrar();
    } else {
      if (k === 37) bt = Math.max(0, bt - 1);
      else if (k === 39) bt = Math.min(4, bt + 1);
      else if (k === 40) { modo = 'canais'; vz = coluna; }
      else if (k === 13) acao();
      if (atual && !(k === 13 && (bt === 0 || bt === 2))) mostrar();
    }
  } else usou = false;
  if (usou) { e.preventDefault(); e.stopImmediatePropagation(); }
}, true);

if (window.tizen && tizen.tvinputdevice) ['MediaPlayPause', 'MediaPlay', 'MediaPause', 'MediaStop'].forEach(function (n) {
  try { tizen.tvinputdevice.registerKey(n); } catch (e) {}
});
escolher();
window.appOk && window.appOk();

