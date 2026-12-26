/* Datos del local. Salen de su folleto (junio de 2026) y de su ficha de Google. */

export const local = {
  nombre: 'Express Kebab',
  telefono: '977 663 765',
  telefonoEnlace: '+34977663765',
  whatsapp: '34977663765',
  calle: 'Ctra. de Valls, Bloc 1',
  ciudad: 'Santa Oliva (Tarragona)',
  direccion: 'Ctra. de Valls, Bloc 1, Santa Oliva (Tarragona)',
  coordenadas: { lat: 41.2262537, lng: 1.5317757 },
  googleMaps:
    'https://www.google.com/maps/place/EXPRESS+KEBAB/@41.2262537,1.5317757,17z/data=!4m6!3m5!1s0x12a38b266d711b1f:0x7c0d00fda2869354!8m2!3d41.2262537!4d1.5317757!16s%2Fg%2F11f4v93dn4',
  comoLlegar: 'https://www.google.com/maps/dir/?api=1&destination=41.2262537,1.5317757',
  mapa: 'https://www.openstreetmap.org/export/embed.html?bbox=1.52620%2C41.22340%2C1.53740%2C41.22910&layer=mapnik&marker=41.2262537%2C1.5317757',
}

/* El folleto dice «para recoger en local». Si algún día reparten, poner true. */
export const reparto = false

/* Si se dan de alta en alguna plataforma, pegar aquí el enlace y sale el botón. */
export const plataformas = [
  { nombre: 'Just Eat', url: null },
  { nombre: 'Glovo', url: null },
  { nombre: 'Uber Eats', url: null },
]

/* 0 = domingo … 6 = sábado. Una hora de cierre menor que la de apertura es del día siguiente. */
export const horario = [
  { abre: '12:00', cierra: '00:00' },
  { abre: '12:00', cierra: '00:00' },
  { abre: '12:00', cierra: '00:00' },
  { abre: '12:00', cierra: '00:00' },
  { abre: '12:00', cierra: '00:00' },
  { abre: '12:00', cierra: '00:00' },
  { abre: '12:00', cierra: '00:00' },
]

/* Lo cambia el panel: 'AAAA-MM-DD', último día cerrado, o vacío. */
export const cierre = { hasta: '' }

export const dias = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']
