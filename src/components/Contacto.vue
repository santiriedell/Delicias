<template>
  <div class="container mt-5">
    <h1 class="text-center">Contacto</h1>
    
    <form >
      <div class="mb-3">
        <label for="nombre" class="form-label">Nombre</label>
        <input type="text" id="nombre"  class="form-control" required />
      </div>
      <div class="mb-3">
        <label for="email" class="form-label">Correo Electrónico</label>
        <input type="email" id="email"  class="form-control" required />
      </div>
      <div class="mb-3">
        <label for="mensaje" class="form-label">Mensaje</label>
        <textarea id="mensaje"  class="form-control" rows="5" required></textarea>
      </div>
      <button type="submit" class="btn btn-primary">Enviar</button>
    </form>
  </div>
</template>

<style scoped>
.container {
  max-width: 500px;
  margin: 40px auto;
  background: #fff6f0;
  border-radius: 14px;
  box-shadow: 0 2px 12px rgba(212,138,110,0.08);
  padding: 32px 24px;
}

h1 {
  color: #e9a6b2;
  font-weight: bold;
  margin-bottom: 24px;
}

.form-label {
  color: #a67c52;
  font-weight: 600;
}

.form-control {
  border-radius: 8px;
  border: 1.5px solid #f2cccc;
  background: #fff;
  font-size: 1rem;
  margin-bottom: 12px;
}

.btn-primary {
  background: #f2cccc;
  color: #a67c52;
  border: none;
  border-radius: 8px;
  padding: 10px 32px;
  font-weight: bold;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-primary:hover {
  background: #ffe5e0;
  color: #6d4c41;
}
</style>


