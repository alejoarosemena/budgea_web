'use strict';

const $ = (selector) => document.querySelector(selector);
const icono = (nombre) => `<svg aria-hidden="true"><use href="#${nombre}"/></svg>`;

// --- Idioma: el español vive en el HTML y el inglés en data-en ---------------
let idioma = 'es';
const traducibles = [...document.querySelectorAll('[data-en]')].map((el) => ({
  el,
  es: el.innerHTML,
  en: el.dataset.en,
}));

function ponerIdioma(nuevo) {
  idioma = nuevo;
  document.documentElement.lang = nuevo;
  for (const t of traducibles) t.el.innerHTML = t[nuevo];
  const boton = $('.idioma');
  boton.textContent = nuevo === 'es' ? 'EN' : 'ES';
  boton.setAttribute('aria-label', nuevo === 'es' ? 'Read in English' : 'Leer en español');
  try { localStorage.setItem('idioma', nuevo); } catch {}
  if ($('#monto')) contestar();
}

// --- Portada: una frase se convierte en gastos --------------------------------
// Datos inventados. Quedan $215 para 10 días antes de anotar nada.
const PRESUPUESTO = 600;
const QUEDABA = 215;
const DIAS = 10;
const FRASES = {
  almuerzo: {
    medio: 'mic',
    dicho: '«12 en almuerzo y 3 de taxi»',
    gastos: [['Almuerzo', 'Comida', 12], ['Taxi', 'Transporte', 3]],
  },
  cine: {
    medio: 'mic',
    dicho: '«Fui al cine, 9, y 6.50 en canguil»',
    gastos: [['Cine', 'Entretenimiento', 9], ['Canguil', 'Comida', 6.5]],
  },
  recibo: {
    medio: 'camara',
    dicho: 'Foto del recibo de la farmacia',
    gastos: [['Farmacia', 'Salud', 18.4]],
  },
};
const CATEGORIAS = {
  Comida: ['comida', '#F8B4C4'],
  Transporte: ['auto', '#B4D4E8'],
  Entretenimiento: ['cine', '#D4B8E8'],
  Salud: ['salud', '#C4E5A8'],
};

function mostrar(clave, animar = true) {
  const { medio, dicho, gastos } = FRASES[clave];
  document.querySelectorAll('.frase').forEach((b) =>
    b.setAttribute('aria-pressed', String(b.dataset.frase === clave)),
  );
  $('#dicho').innerHTML = icono(medio) + `<span>${dicho}</span>`;
  $('#filas').innerHTML = gastos
    .map(([nombre, categoria, monto], i) => {
      const [dibujo, tinte] = CATEGORIAS[categoria];
      return `<li class="fila${animar ? ' nueva' : ''}" style="--c:${tinte};animation-delay:${i * 0.12}s">
        <i>${icono(dibujo)}</i><span>${nombre}<small>${categoria}</small></span><b>$${monto.toFixed(2)}</b></li>`;
    })
    .join('');
  const queda = QUEDABA - gastos.reduce((suma, g) => suma + g[2], 0);
  $('#pordia').textContent = `Te quedan $${Math.floor(queda / DIAS)} por día`;
  $('#total').textContent = `Son $${Math.floor(queda)} para ${DIAS} días.`;
  $('#avance').style.width = `${((PRESUPUESTO - queda) / PRESUPUESTO) * 100}%`;
}

// --- ¿Puedo gastar esto?: las mismas cuentas que hace la app -------------------
const DISPONIBLE = 200;
const HABITUAL = 14;

function contestar() {
  const campo = $('#monto');
  const monto = Number(campo.value);
  const despues = DISPONIBLE - monto;
  const porDia = Math.floor(despues / DIAS);
  const en = idioma === 'en';
  $('#cuanto').textContent = `$${monto}`;
  campo.style.setProperty('--v', `${((monto - campo.min) / (campo.max - campo.min)) * 100}%`);
  campo.setAttribute('aria-valuetext', en ? `${monto} dollars` : `${monto} dólares`);

  let tono, titulo, detalle;
  if (despues < 0) {
    tono = 'mal';
    titulo = en ? 'You can’t afford it' : 'No te alcanza';
    detalle = en
      ? `You have $${DISPONIBLE} left for ${DIAS} days. You’d go over by $${-despues}.`
      : `Te quedan $${DISPONIBLE} para ${DIAS} días. Te pasarías por $${-despues}.`;
  } else {
    const justo = porDia < HABITUAL;
    tono = justo ? 'cuidado' : 'bien';
    titulo = justo
      ? en ? 'Yes, but it’s tight' : 'Te alcanza, pero justo'
      : en ? 'Yes, you can' : 'Sí, te alcanza';
    detalle = en
      ? `You’d have $${porDia} a day until the end of the month.`
      : `Te quedarían $${porDia} por día hasta fin de mes.`;
    if (justo) detalle += en ? ` You usually spend about $${HABITUAL}.` : ` Sueles gastar unos $${HABITUAL}.`;
  }
  const caja = $('#respuesta');
  caja.className = `respuesta ${tono}`;
  caja.innerHTML = `<strong>${titulo}</strong><p>${detalle}</p>`;
}

// --- Arranque -----------------------------------------------------------------
$('.idioma').addEventListener('click', () => ponerIdioma(idioma === 'es' ? 'en' : 'es'));
if ($('#filas')) {
  document.querySelectorAll('.frase').forEach((b) =>
    b.addEventListener('click', () => mostrar(b.dataset.frase)),
  );
  mostrar('almuerzo', false);
}
if ($('#monto')) {
  $('#monto').addEventListener('input', contestar);
  contestar();
}
let guardado = null;
try { guardado = localStorage.getItem('idioma'); } catch {}
if (guardado === 'en') ponerIdioma('en');
