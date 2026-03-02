<template>
  <div>
    <h2>v-for</h2>
    <p>
      La directiva <code>v-for</code> permite recorrer un arreglo o lista y renderizar un elemento por cada ítem.
    </p>
    <p>La sintaxis es: <code>v-for="item in lista"</code>.</p>

    <div class="box">
      <p><strong>Lista de frutas:</strong></p>
      <ul style="margin-top: 10px; padding-left: 20px;">
        <li v-for="fruta in frutas" :key="fruta" style="margin-bottom: 6px;">
          🍎 {{ fruta }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
const frutas = ['Manzana', 'Naranja', 'Plátano', 'Mango', 'Uva']
</script>