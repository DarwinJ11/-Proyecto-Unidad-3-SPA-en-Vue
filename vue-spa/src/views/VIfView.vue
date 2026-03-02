<template>
  <div>
    <h2>v-if / v-else-if / v-else</h2>
    <p>
      La directiva <code>v-if</code> muestra un elemento solo si la condición es verdadera.
      Puedes encadenar condiciones con <code>v-else-if</code> y un caso final con <code>v-else</code>.
    </p>
    <p>El elemento que no cumple la condición <strong>no se agrega al DOM</strong>.</p>

    <div class="box">
      <p>Selecciona una temperatura:</p>
      <button @click="temp = 5">Frío (5°)</button>
      <button @click="temp = 22">Agradable (22°)</button>
      <button @click="temp = 38">Calor (38°)</button>

      <p v-if="temp < 10" style="color: blue; margin-top: 10px;">🥶 Hace frío</p>
      <p v-else-if="temp <= 28" style="color: green; margin-top: 10px;">😊 Temperatura agradable</p>
      <p v-else style="color: red; margin-top: 10px;">🔥 Hace mucho calor</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const temp = ref(22)
</script>