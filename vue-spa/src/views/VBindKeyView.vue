<template>
  <div>
    <h2>v-bind:key</h2>
    <p>
      Cuando usamos <code>v-for</code>, Vue necesita identificar de forma única cada elemento de la lista.
      Para eso usamos <code>:key</code> (que es la forma abreviada de <code>v-bind:key</code>).
    </p>
    <p>
      La <code>key</code> ayuda a Vue a actualizar el DOM de manera eficiente cuando la lista cambia.
      Debe ser un valor <strong>único</strong>, como un id.
    </p>

    <div class="box">
      <p><strong>Lista de estudiantes con ID único:</strong></p>
      <ul style="margin-top: 10px; padding-left: 20px;">
        <li v-for="estudiante in estudiantes" :key="estudiante.id" style="margin-bottom: 8px;">
          🎓 <strong>{{ estudiante.nombre }}</strong> — ID: {{ estudiante.id }}
        </li>
      </ul>
      <button @click="agregarEstudiante" style="margin-top: 14px;">Agregar estudiante</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const estudiantes = ref([
  { id: 1, nombre: 'Ana García' },
  { id: 2, nombre: 'Luis Pérez' },
  { id: 3, nombre: 'María López' },
])

let nextId = 4
const nombres = ['Carlos', 'Sofía', 'Diego', 'Valentina', 'Andrés']
let idx = 0

function agregarEstudiante() {
  estudiantes.value.push({ id: nextId++, nombre: nombres[idx++ % nombres.length] + ' Nuevo' })
}
</script>