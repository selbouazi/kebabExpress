/*
  La carta. Platos, precios y suplementos salen del folleto del local.

  Cada plato: id, nombre, desc, precio (€), foto y, si hace falta:
    opciones   grupos que se eligen al pedirlo (ver «grupos» más abajo)
    menu       id del menú que lo lleva con patatas y bebida
    alergenos  los que seguro lleva por sus ingredientes
    oferta     { dia: 0-6, precio }  precio especial un día de la semana
    agotado    true para que no se pueda pedir hoy
*/

const extra = 0.5

export const grupos = {
  carne: {
    titulo: 'Carne',
    obligatorio: true,
    opciones: [
      { id: 'pollo', nombre: 'Pollo' },
      { id: 'ternera', nombre: 'Ternera' },
      { id: 'mixto', nombre: 'Mixto' },
    ],
  },
  bebida: {
    titulo: 'Bebida',
    obligatorio: true,
    opciones: [
      { id: 'coca-cola', nombre: 'Coca-Cola' },
      { id: 'fanta', nombre: 'Fanta' },
      { id: 'sprite', nombre: 'Sprite' },
    ],
  },
  tamano: {
    titulo: 'Cuántas',
    obligatorio: true,
    opciones: [
      { id: '5', nombre: '5 unidades' },
      { id: '10', nombre: '10 unidades', precio: 5 },
    ],
  },
  relleno: {
    titulo: 'Relleno',
    obligatorio: true,
    opciones: [
      { id: 'completo', nombre: 'Completo' },
      { id: 'solo-carne', nombre: 'Solo carne', precio: extra },
    ],
  },
  pizza: {
    titulo: 'Qué pizza',
    obligatorio: true,
    opciones: [
      { id: '1', nombre: 'Pollo kebab' },
      { id: '2', nombre: 'Mixto kebab' },
      { id: '3', nombre: 'Ternera kebab' },
      { id: '4', nombre: 'Mixto kebab picante' },
      { id: '5', nombre: 'Margarita' },
      { id: '8', nombre: 'Atún con cebolla', precio: 1 },
      { id: '9', nombre: 'Atún con olivas', precio: 1 },
      { id: '10', nombre: 'Atún con queso', precio: 1 },
      { id: '11', nombre: 'Vegetal', precio: 1 },
      { id: '12', nombre: 'Express Pizza', precio: 1 },
    ],
  },
  quitar: {
    titulo: 'Quitar',
    varios: true,
    opciones: [
      { id: 'sin-tomate', nombre: 'Sin tomate' },
      { id: 'sin-cebolla', nombre: 'Sin cebolla' },
      { id: 'sin-salsa', nombre: 'Sin salsa' },
      { id: 'sin-lechuga', nombre: 'Sin lechuga', precio: extra },
    ],
  },
  extrasKebab: {
    titulo: 'Añadir',
    varios: true,
    opciones: [
      { id: 'queso', nombre: 'Queso', precio: extra },
      { id: 'doble-carne', nombre: 'Doble carne', precio: extra },
    ],
  },
  extrasMenu: {
    titulo: 'Añadir',
    varios: true,
    opciones: [
      { id: 'queso', nombre: 'Queso', precio: extra },
      { id: 'doble-carne', nombre: 'Doble carne', precio: extra },
      { id: 'solo-carne', nombre: 'Solo carne', precio: extra },
    ],
  },
  extrasPizza: {
    titulo: 'Ingredientes extra',
    varios: true,
    opciones: [
      { id: 'pollo', nombre: 'Pollo', precio: extra },
      { id: 'ternera', nombre: 'Ternera', precio: extra },
      { id: 'atun', nombre: 'Atún', precio: extra },
      { id: 'maiz', nombre: 'Maíz', precio: extra },
      { id: 'cebolla', nombre: 'Cebolla', precio: extra },
      { id: 'tomate', nombre: 'Tomate natural', precio: extra },
      { id: 'queso', nombre: 'Extra de queso', precio: extra },
    ],
  },
}

const panYogur = ['gluten', 'lácteos']
const pizza = ['gluten', 'lácteos']
const pizzaAtun = ['gluten', 'lácteos', 'pescado']
const burger = ['gluten', 'lácteos', 'sésamo']

export const carta = [
  {
    id: 'menus',
    nombre: 'Menús',
    desc: 'El plato, algo para acompañar y la bebida.',
    platos: [
      { id: 'menu-kebab', nombre: 'Menú kebab', desc: 'Kebab, patatas y bebida', precio: 8, foto: 'menu-kebab', opciones: ['carne', 'bebida', 'extrasMenu', 'quitar'], alergenos: panYogur },
      { id: 'menu-durum', nombre: 'Menú durum', desc: 'Durum, patatas y bebida', precio: 8.5, foto: 'menu-durum', opciones: ['carne', 'bebida', 'extrasMenu', 'quitar'], alergenos: panYogur },
      { id: 'menu-plato-kebab', nombre: 'Menú plato kebab', desc: 'Plato kebab, pan y bebida', precio: 8, foto: 'menu-plato-kebab', opciones: ['carne', 'bebida'], alergenos: ['gluten'] },
      { id: 'menu-taco', nombre: 'Menú taco', desc: 'Taco, patatas y bebida', precio: 9, foto: 'menu-taco', opciones: ['carne', 'bebida'], alergenos: ['gluten'] },
      { id: 'menu-burger-pollo', nombre: 'Menú burger de pollo', desc: 'Hamburguesa de pollo, patatas y bebida', precio: 7, foto: 'menu-burger-pollo', opciones: ['bebida'], alergenos: burger },
      { id: 'menu-burger-ternera', nombre: 'Menú burger de ternera', desc: 'Hamburguesa de ternera, patatas y bebida', precio: 9, foto: 'menu-burger-ternera', opciones: ['bebida'], alergenos: burger },
      { id: 'menu-durum-gratinado', nombre: 'Menú durum gratinado', desc: 'Durum gratinado, patatas y bebida', precio: 9.5, foto: 'menu-durum-gratinado', opciones: ['carne', 'bebida'], alergenos: panYogur },
      { id: 'menu-pizza-patatas', nombre: 'Pizza, patatas y bebida', desc: 'Con la pizza que elijas', precio: 9.5, foto: 'pizza-patatas-bebida', opciones: ['pizza', 'bebida'], alergenos: pizza },
      { id: 'menu-pizza-ensalada', nombre: 'Pizza, ensalada y bebida', desc: 'Con la pizza que elijas', precio: 10, foto: 'pizza-ensalada-bebida', opciones: ['pizza', 'bebida'], alergenos: pizza },
      { id: 'menu-pizza-nuggets', nombre: 'Pizza, patatas y nuggets', desc: 'Con la pizza que elijas', precio: 10, foto: 'pizza-patatas-nuggets', opciones: ['pizza'], alergenos: pizza },
    ],
  },
  {
    id: 'kebabs',
    nombre: 'Kebabs',
    desc: 'En pan turco o en durum, con la carne que quieras.',
    platos: [
      { id: 'kebab-completo', nombre: 'Kebab completo', desc: 'Pan turco, lechuga, tomate, cebolla y salsa de yogur', precio: 4, foto: 'kebab-completo', menu: 'menu-kebab', opciones: ['carne', 'extrasKebab', 'quitar'], alergenos: panYogur, oferta: { dia: 2, precio: 2.99 } },
      { id: 'kebab-solo-carne', nombre: 'Kebab solo carne', desc: 'Pan turco, carne y salsa de yogur', precio: 4.5, foto: 'kebab-solo-carne', opciones: ['carne', 'extrasKebab'], alergenos: panYogur },
      { id: 'durum-completo', nombre: 'Durum completo', desc: 'Lechuga, tomate, cebolla y salsa de yogur', precio: 5, foto: 'durum', menu: 'menu-durum', opciones: ['carne', 'extrasKebab', 'quitar'], alergenos: panYogur },
      { id: 'durum-solo-carne', nombre: 'Durum solo carne', desc: 'Carne y salsa de yogur', precio: 5.5, foto: 'durum-solo-carne', opciones: ['carne', 'extrasKebab'], alergenos: panYogur },
      { id: 'durum-gratinado', nombre: 'Durum gratinado', desc: 'Con queso gratinado por encima', precio: 6.5, foto: 'durum-gratinado', menu: 'menu-durum-gratinado', opciones: ['relleno', 'carne'], alergenos: panYogur },
      { id: 'taco', nombre: 'Taco', desc: 'Relleno y tostado a la plancha', precio: 5, foto: 'taco', menu: 'menu-taco', opciones: ['carne'], alergenos: ['gluten'] },
      { id: 'doner-box', nombre: 'Doner box', desc: 'Patatas y carne en caja', precio: 5, foto: 'doner-box', opciones: ['carne'] },
    ],
  },
  {
    id: 'platos',
    nombre: 'Platos',
    desc: 'Para comer sentado y con tenedor.',
    platos: [
      { id: 'plato-kebab', nombre: 'Plato kebab', desc: 'Carne, patatas y ensalada', precio: 6.5, foto: 'plato-kebab', menu: 'menu-plato-kebab', opciones: ['carne'] },
      { id: 'plato-solo-carne', nombre: 'Plato solo carne', desc: '', precio: 7, foto: 'plato-solo-carne', opciones: ['carne'] },
      { id: 'plato-arroz', nombre: 'Plato kebab con arroz', desc: 'Carne, arroz y ensalada', precio: 9, foto: 'plato-arroz', opciones: ['carne'] },
      { id: 'plato-infantil', nombre: 'Plato kebab infantil', desc: 'Patatas y carne', precio: 4, foto: 'plato-infantil', opciones: ['carne'] },
      { id: 'plato-gratinado', nombre: 'Plato gratinado', desc: 'Con queso gratinado al horno', precio: 10, foto: 'plato-gratinado', opciones: ['carne'], alergenos: ['lácteos'] },
      { id: 'gratinado-infantil', nombre: 'Gratinado infantil', desc: 'El gratinado en tamaño pequeño', precio: 5, foto: 'gratinado-infantil', opciones: ['carne'], alergenos: ['lácteos'] },
      { id: 'seekh-kebab', nombre: 'Seekh kebab', desc: '4 unidades con patatas, verdura y salsas', precio: 6, foto: 'seekh-kebab', etiqueta: 'picante' },
    ],
  },
  {
    id: 'burgers',
    nombre: 'Burgers',
    desc: 'En pan con sésamo.',
    platos: [
      { id: 'burger-pollo', nombre: 'Burger de pollo', desc: 'Lechuga, tomate, salsa y queso', precio: 4.5, foto: 'burger-pollo', menu: 'menu-burger-pollo', alergenos: burger },
      { id: 'burger-ternera', nombre: 'Burger de ternera', desc: 'Lechuga, tomate, cebolla, salsa y queso', precio: 5, foto: 'burger-ternera', menu: 'menu-burger-ternera', alergenos: burger },
    ],
  },
  {
    id: 'pizzas',
    nombre: 'Pizzas',
    desc: 'Y con los ingredientes extra que quieras, a 0,50 € cada uno.',
    platos: [
      { id: 'pizza-pollo', nombre: 'Pollo kebab', desc: 'Nº 1', precio: 7.5, foto: 'pizza-pollo', opciones: ['extrasPizza'], alergenos: pizza },
      { id: 'pizza-mixta', nombre: 'Mixto kebab', desc: 'Nº 2. Pollo y ternera', precio: 7.5, foto: 'pizza-mixta', opciones: ['extrasPizza'], alergenos: pizza },
      { id: 'pizza-ternera', nombre: 'Ternera kebab', desc: 'Nº 3', precio: 7.5, foto: 'pizza-ternera', opciones: ['extrasPizza'], alergenos: pizza },
      { id: 'pizza-picante', nombre: 'Mixto kebab picante', desc: 'Nº 4. Pollo, ternera y picante', precio: 7.5, foto: 'pizza-picante', etiqueta: 'picante', opciones: ['extrasPizza'], alergenos: pizza },
      { id: 'pizza-margarita', nombre: 'Margarita', desc: 'Nº 5', precio: 7.5, foto: 'pizza-margarita', etiqueta: 'vegetariano', opciones: ['extrasPizza'], alergenos: pizza },
      { id: 'pizza-calzone', nombre: 'Calzone', desc: 'Nº 6', precio: 8, foto: 'pizza-calzone', opciones: ['extrasPizza'], alergenos: pizza },
      { id: 'pizza-4-quesos', nombre: '4 quesos', desc: 'Nº 7', precio: 7.5, foto: 'pizza-4-quesos', etiqueta: 'vegetariano', opciones: ['extrasPizza'], alergenos: pizza },
      { id: 'pizza-atun-cebolla', nombre: 'Atún con cebolla', desc: 'Nº 8', precio: 7.5, foto: 'pizza-atun-cebolla', opciones: ['extrasPizza'], alergenos: pizzaAtun },
      { id: 'pizza-atun-olivas', nombre: 'Atún con olivas', desc: 'Nº 9', precio: 7.5, foto: 'pizza-atun-olivas', opciones: ['extrasPizza'], alergenos: pizzaAtun },
      { id: 'pizza-atun-queso', nombre: 'Atún con queso', desc: 'Nº 10', precio: 7.5, foto: 'pizza-atun-queso', opciones: ['extrasPizza'], alergenos: pizzaAtun },
      { id: 'pizza-vegetal', nombre: 'Vegetal', desc: 'Nº 11', precio: 7.5, foto: 'pizza-vegetal', etiqueta: 'vegetariano', opciones: ['extrasPizza'], alergenos: pizza },
      { id: 'pizza-express', nombre: 'Express Pizza', desc: 'Nº 12. Salsa de tomate, atún, queso y la carne que elijas', precio: 10.5, foto: 'pizza-express', opciones: ['carne', 'extrasPizza'], alergenos: pizzaAtun },
    ],
  },
  {
    id: 'picar',
    nombre: 'Para picar',
    desc: 'Para compartir, o no.',
    platos: [
      { id: 'alitas', nombre: 'Alitas', desc: 'Con salsa para mojar', precio: 5, foto: 'alitas' },
      { id: 'tiras-pollo', nombre: 'Tiras de pollo', desc: '5 o 10 unidades', precio: 5, foto: 'tiras-pollo-5', opciones: ['tamano'], alergenos: ['gluten'] },
      { id: 'nuggets', nombre: 'Nuggets', desc: '7 unidades', precio: 4, foto: 'nuggets', alergenos: ['gluten'] },
      { id: 'nuggets-patatas', nombre: 'Nuggets con patatas', desc: '4 unidades y patatas fritas', precio: 4, foto: 'nuggets-patatas', alergenos: ['gluten'] },
      { id: 'samosa', nombre: 'Samosas de pollo', desc: '4 unidades', precio: 6, foto: 'samosa', alergenos: ['gluten'] },
      { id: 'patatas-fritas', nombre: 'Patatas fritas', desc: 'Con salsa', precio: 3, foto: 'patatas-fritas' },
      { id: 'patatas-bravas', nombre: 'Patatas bravas', desc: '', precio: 3, foto: 'patatas-bravas' },
      { id: 'patatas-deluxe', nombre: 'Patatas deluxe', desc: 'Gajos con su salsa', precio: 3.5, foto: 'patatas-deluxe' },
    ],
  },
  {
    id: 'verde',
    nombre: 'Falafel y ensaladas',
    desc: 'El falafel es una croqueta vegetal.',
    platos: [
      { id: 'falafel-pan', nombre: 'Falafel en pan turco', desc: '', precio: 5, foto: 'falafel-pan', etiqueta: 'vegetariano', opciones: ['quitar'], alergenos: ['gluten'] },
      { id: 'falafel-durum', nombre: 'Falafel en durum', desc: '', precio: 5.5, foto: 'falafel-durum', etiqueta: 'vegetariano', opciones: ['quitar'], alergenos: ['gluten'] },
      { id: 'falafel-plato', nombre: 'Falafel en plato', desc: '', precio: 5.5, foto: 'falafel-plato', etiqueta: 'vegetariano' },
      { id: 'ensalada-turca', nombre: 'Ensalada turca', desc: '', precio: 3.5, foto: 'ensalada-turca' },
      { id: 'ensalada-atun', nombre: 'Ensalada de atún', desc: '', precio: 3.5, foto: 'ensalada-atun', alergenos: ['pescado'] },
    ],
  },
  {
    id: 'bebidas',
    nombre: 'Bebidas',
    desc: '',
    platos: [
      { id: 'refresco', nombre: 'Refresco 33 cl', desc: 'Coca-Cola, Fanta o Sprite', precio: 1.5, foto: 'refrescos', opciones: ['bebida'] },
      { id: 'agua-pequena', nombre: 'Agua pequeña', desc: '', precio: 1, foto: 'agua-pequena' },
      { id: 'agua-grande', nombre: 'Agua 1,5 litros', desc: '', precio: 1.5, foto: 'agua-grande' },
    ],
  },
]

/* No sale en la carta como plato: se ofrece dentro del pedido. */
export const salsa = { id: 'bote-salsa', nombre: 'Bote de salsa', desc: '', precio: 0.5, foto: null }

export const platos = [...carta.flatMap((c) => c.platos), salsa]
const porId = new Map(platos.map((p) => [p.id, p]))
export const plato = (id) => porId.get(id)
