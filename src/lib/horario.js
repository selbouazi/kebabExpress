import { cierre, dias, horario } from '../data/restaurantData.js'

const enMinutos = (hora) => {
  const [h, m] = hora.split(':').map(Number)
  return h * 60 + m
}

export const aHora = (min) => {
  const m = ((min % 1440) + 1440) % 1440
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
}

/** Día de la semana (0-6) y minuto del día en la hora del local, no en la del móvil del cliente. */
export function ahoraLocal(fecha = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'Europe/Madrid',
      weekday: 'short',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(fecha)
      .map((x) => [x.type, x.value])
  )
  return {
    dia: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday),
    min: Number(p.hour) * 60 + Number(p.minute),
    fecha: `${p.year}-${p.month}-${p.day}`,
  }
}

const masDias = (fecha, n) => new Date(Date.parse(fecha) + n * 864e5).toISOString().slice(0, 10)

/** Turno de un día, en minutos desde las 00:00 de ese día. El cierre puede pasar de 1440. */
function turno(dia, fecha) {
  const h = horario[dia]
  if (!h || fecha <= cierre.hasta) return null
  const abre = enMinutos(h.abre)
  let cierra = enMinutos(h.cierra)
  if (cierra <= abre) cierra += 1440
  return { abre, cierra }
}

/**
 * Situación del local ahora mismo.
 * abierto, y el turno en el que se puede recoger: `dia` (0-6), `enDias` (0 = hoy), `desde` y `cierra`.
 */
export function estadoLocal(fecha) {
  const { dia, min, fecha: esteDia } = ahoraLocal(fecha)
  const ayer = (dia + 6) % 7
  const tAyer = turno(ayer, masDias(esteDia, -1))
  if (tAyer && min + 1440 < tAyer.cierra) {
    return { abierto: true, dia: ayer, enDias: 0, ahora: min + 1440, ...tAyer }
  }
  const hoy = turno(dia, esteDia)
  if (hoy && min >= hoy.abre && min < hoy.cierra) {
    return { abierto: true, dia, enDias: 0, ahora: min, ...hoy }
  }
  if (hoy && min < hoy.abre) return { abierto: false, dia, enDias: 0, ahora: null, ...hoy }
  for (let k = 1; k <= 370; k++) {
    const d = (dia + k) % 7
    const f = masDias(esteDia, k)
    const t = turno(d, f)
    if (t) return { abierto: false, dia: d, enDias: k, fecha: f, ahora: null, ...t }
  }
  return null
}

const diaDelMes = (f) =>
  `el ${new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(f))}`

export const nombreDia = (estado) =>
  estado.enDias === 0 ? 'hoy' : estado.enDias === 1 ? 'mañana' : estado.enDias < 7 ? `el ${dias[estado.dia]}` : diaDelMes(estado.fecha)

export const textoEstado = (estado) =>
  !estado
    ? 'Cerrado'
    : estado.abierto
      ? `Abierto hasta las ${aHora(estado.cierra)}`
      : `Cerrado. Abre ${nombreDia(estado)} a las ${aHora(estado.abre)}`

const MARGEN = 20 // minutos mínimos para preparar
const PASO = 15

/** Horas de recogida que se ofrecen, cada cuarto de hora, hasta un cuarto antes de cerrar. */
export function horasRecogida(estado) {
  if (!estado) return []
  const min = estado.abierto ? estado.ahora + MARGEN : estado.abre + PASO
  const r = []
  for (let m = Math.ceil(min / PASO) * PASO; m <= estado.cierra - PASO; m += PASO) r.push(aHora(m))
  return r
}

/** «Todos los días, de 12:00 a 00:00», o una línea por cada grupo de días seguidos iguales. */
export function resumenHorario() {
  const orden = [1, 2, 3, 4, 5, 6, 0]
  const texto = (d) => (horario[d] ? `${horario[d].abre} a ${horario[d].cierra}` : 'cerrado')
  const r = []
  for (const d of orden) {
    const u = r[r.length - 1]
    if (u && u.horas === texto(d)) u.fin = d
    else r.push({ ini: d, fin: d, horas: texto(d) })
  }
  if (r.length === 1) return [{ dias: 'Todos los días', horas: r[0].horas }]
  return r.map((x) => ({
    dias: x.ini === x.fin ? dias[x.ini] : `${dias[x.ini]} a ${dias[x.fin]}`,
    horas: x.horas,
  }))
}
