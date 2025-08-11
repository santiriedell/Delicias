<template>
  <div id="app">
    <nav class="navbar navbar-expand-lg navbar-light bg-light">
      <div class="container-fluid">
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto">
            <img src="/public/Sticker Circular Producto de Pastelería Dulce Rosa.png" alt="" class="logo" />
            <li class="nav-item">
              <router-link to="/pedir-pedido" class="nav-link">Pedir Pedido</router-link>
            </li>
            <li class="nav-item">
              <router-link to="/contacto" class="nav-link">Contacto</router-link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
    <h1>Bienvenidos a delicias cassona</h1>
    
    <router-view></router-view> 
  </div>
</template>

<script setup>
</script>

<style scoped>
body, #app {
  background: linear-gradient(135deg, #fff6f0 60%, #f2e9e1 100%);
  min-height: 100vh;
}

h1{
  text-align: center;
}

.logo {
  width: 50px;
  height: 50px;
  margin-right: 10px;
} 
.navbar {
  margin-bottom: 20px;
  background: #f2cccc !important;
  border-radius: 0 0 18px 18px;
  box-shadow: 0 2px 12px rgba(212,138,110,0.08);
}
.navbar-nav {
  display: flex;
  align-items: center;
}
.nav-link {
  margin-right: 15px;
  color: #6d4c41;
  text-decoration: none;
  font-weight: 500;
}
.nav-link:hover {
  color: #007bff;
}
  
</style>
