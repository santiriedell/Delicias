<template>
  <div>
    <h2 class="text-center">Nuestras variedades</h2>
    <div class="container mt-5">
      <div class="grid">
        <div v-for="producto in productos" :key="producto.id" class="card">
          <img :src="producto.imagen" :alt="producto.nombre" />
          <h2>{{ producto.nombre }}</h2>
          <p>{{ producto.descripcion }}</p>
        </div>
      </div>
    </div>

    <div class="container mt-4">
      <h3>Tu pedido</h3>
      <div class="selector-list selector-list-wide">
        <div class="selector-form">
          <div class="selector-row">
            <div>
              <label for="productoSelect">Producto:</label>
              <select id="productoSelect" v-model="productoSeleccionadoId" class="select-input select-input-wide">
                <option disabled value="">Selecciona un producto</option>
                <option v-for="producto in productos" :key="producto.id" :value="producto.id">
                  {{ producto.nombre }}
                </option>
              </select>
            </div>
            <div>
              <label for="cantidadSelect">Cantidad:</label>
              <select id="cantidadSelect" v-model="cantidadSeleccionada" class="select-input select-input-wide">
                <option disabled value="">Cantidad</option>
                <option v-for="n in 12" :key="n" :value="n">{{ n }}</option>
              </select>
            </div>
          </div>
          <div class="text-end mt-2">
            <button class="btn btn-success" @click="agregarAlPedido">Agregar al pedido</button>
          </div>
        </div>
        <button class="btn btn-success mt-2" @click="mostrarSelector = false" style="display:none;">Aceptar</button>
      </div>
    </div>

    <div v-if="pedido.length > 0" class="mt-5">
      <h2>Tu Pedido</h2>
      <ul>
        <li v-for="producto in pedido" :key="producto.id">
          {{ producto.nombre }} - Cantidad: {{ producto.cantidad }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const productoSeleccionadoId = ref('')
const cantidadSeleccionada = ref('')
const pedido = ref([])

const productos = ref([
  { id: 1, nombre: 'Pastel de Chocolate', descripcion: 'Pastel húmedo con cobertura de ganache.', imagen: '/public/chocolate.png' },
  { id: 2, nombre: 'Tarta de Fresas', descripcion: 'Base crujiente con fresas frescas y crema pastelera.', imagen: '/public/tortalimo.png' },
  { id: 3, nombre: 'Cheesecake', descripcion: 'Clásico cheesecake horneado con mermelada de frutos rojos.', imagen: '/public/chees.png' },
  { id: 4, nombre: 'Donas', descripcion: 'Mini pastelitos de vainilla con frosting colorido.', imagen: '/public/donut.png' },
  { id: 5, nombre: 'Tarta', descripcion: 'Brownies caseros con nueces y chispas de chocolate.', imagen: '/public/tarta.png' },
  { id: 6, nombre: 'Macarones', descripcion: 'Delicados macarons franceses de varios sabores.', imagen: '/public/macarones.png' },
  { id: 7, nombre: 'Criollos dulces', descripcion: 'Delicados criollos de dulce de leche.', imagen: '/public/Criollos dulces.png' },
  { id: 8, nombre: 'Medialunas', descripcion: 'Delicadas medialunas de manteca.', imagen: '/public/medialunas.png' }
])

const agregarAlPedido = () => {
  if (!productoSeleccionadoId.value || !cantidadSeleccionada.value) return
  const producto = productos.value.find(p => p.id === Number(productoSeleccionadoId.value))
  if (!producto) return
  const existente = pedido.value.find(p => p.id === producto.id)
  if (existente) {
    existente.cantidad = cantidadSeleccionada.value
  } else {
    pedido.value.push({ ...producto, cantidad: cantidadSeleccionada.value })
  }
  productoSeleccionadoId.value = ''
  cantidadSeleccionada.value = ''
}

const realizarPedido = () => {
  if (pedido.value.length === 0) {
    alert('Por favor selecciona al menos un producto.')
  }
}
</script>

<style scoped>
body, .container {
  background: linear-gradient(135deg, #fff6f0 60%, #f2e9e1 100%);
}

.container {
  max-width: 900px;
  margin: 40px auto;
  background: rgba(255, 246, 240, 0.95);
  border-radius: 18px;
  box-shadow: 0 4px 24px rgba(212,138,110,0.08);
  padding: 32px 24px;
}

.selector-list,
.selector-list-wide {
  background: #fffaf7;
  border: 1px solid #f2cccc;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(212,138,110,0.06);
}

.card {
  background: #fffaf7;
  border: 1px solid #f2cccc;
  border-radius: 10px;
  padding: 15px;
  text-align: center;
  transition: transform 0.2s;
}

.card img {
  background: #f2e9e1;
}

.card:hover {
  box-shadow: 0 4px 16px #f2cccc44;
  transform: scale(1.05);
}

.select-input,
.select-input-wide {
  background: #fff6f0;
  border: 1.5px solid #f2cccc;
  border-radius: 8px;
  padding: 8px 12px;
  font-size: 1rem;
}

button,
.btn-success {
  background: #f2cccc;
  color: #6d4c41;
  border: none;
  border-radius: 8px;
  padding: 10px 24px;
  font-weight: bold;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.2s;
}

button:hover,
.btn-success:hover {
  background: #ffe5e0;
  color: #4e342e;
}

h2, h3 {
  color: #d48a6e;
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
}

ul li {
  background: #fff6f0;
  border-radius: 6px;
  padding: 8px 12px;
  margin-bottom: 10px;
  color: #6d4c41;
  font-weight: 500;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}

.card {
  background: #fff;
  border: 1px solid #f2cccc;
  border-radius: 8px;
  padding: 15px;
  text-align: center;
  transition: transform 0.2s;
}

.card img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 4px;
}

.card:hover {
  transform: scale(1.05);
}

.card h2 {
  font-size: 1.25rem;
  margin-top: 10px;
}

.card p {
  font-size: 1rem;
  margin: 10px 0;
}


.productos-seleccion {
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
  margin-top: 20px;
}

.producto-opcion {
  margin: 10px;
  display: flex;
  align-items: center;
}

.producto-opcion span {
  margin-right: 10px;
  font-size: 1rem;
  width: 150px;
}

input[type="number"] {
  width: 80px;
}


button {
  margin-top: 20px;
  padding: 10px 20px;
  background-color: gray;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

button:hover {
  background-color: peachpuff;
}


ul {
  list-style-type: none;
  padding: 0;
}

ul li {
  margin-bottom: 10px;
}

.selector-container {
  margin: 20px 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.selector-box {
  border: 2px solid #f2cccc;
  border-radius: 8px;
  padding: 15px 30px;
  background: #fff;
  cursor: pointer;
  min-width: 200px;
  margin-bottom: 10px;
  font-weight: bold;
  text-align: center;
}

.selector-list {
  background: #fff;
  border: 1px solid #f2cccc;
  border-radius: 8px;
  padding: 15px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  min-width: 250px;
}

.selector-list-wide {
  min-width: 500px;
  max-width: 700px;
  margin: 0 auto;
}

.selector-form {
  margin-bottom: 10px;
}

.selector-row {
  display: flex;
  gap: 40px;
  align-items: center;
}

.select-input {
  padding: 5px 10px;
  border-radius: 5px;
  border: 1px solid #f2cccc;
  background: #fff;
  margin-left: 10px;
}

.select-input-wide {
  min-width: 200px;
  font-size: 1.1rem;
}

.text-end {
  text-align: end;
}
</style>
