<template>
  <div>
    <h2>v-show</h2>
    <p>
      La directiva <code>v-show</code> muestra u oculta un elemento cambiando su propiedad CSS <code>display</code>.
      A diferencia de <code>v-if</code>, el elemento <strong>siempre existe en el DOM</strong>.
    </p>
    <p>Es útil cuando necesitas alternar visibilidad frecuentemente.</p>

    <div class="box">
      <button @click="visible = !visible">
        {{ visible ? 'Ocultar mensaje' : 'Mostrar mensaje' }}
      </button>
      <div v-show="visible" style="margin-top: 12px; text-align: center;">
        <img 
          src="/pedro-raccoon-raccoon.gif" 
          alt="Saludo" 
          style="width: 120px; border-radius: 10px;"
        />
        <p style="color: #42b883; font-weight: bold; margin-top: 8px;">
           ¡Este mensaje está controlado con v-show!
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const visible = ref(true)
</script>