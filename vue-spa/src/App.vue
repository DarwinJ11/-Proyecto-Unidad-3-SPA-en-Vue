<template>
  <div>
    <header>
      <h1>SPA Vue – Estructuras de Control</h1>
      <nav>
        <router-link to="/">Inicio</router-link>
        <router-link to="/v-if">v-if / v-else</router-link>
        <router-link to="/v-show">v-show</router-link>
        <router-link to="/v-for">v-for</router-link>
        <router-link to="/v-bind-key">v-bind:key</router-link>
      </nav>
    </header>

    <main>
      <router-view />
    </main>
  </div>
</template>

<style>
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: Arial, sans-serif; background: #f4f4f4; color: #333; }
header { background: #42b883; color: white; padding: 20px; }
header h1 { margin-bottom: 12px; }
nav { display: flex; gap: 12px; flex-wrap: wrap; }
nav a { color: white; text-decoration: none; padding: 6px 14px; border: 1px solid white; border-radius: 6px; }
nav a.router-link-active { background: white; color: #42b883; font-weight: bold; }
main { max-width: 800px; margin: 30px auto; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
h2 { color: #42b883; margin-bottom: 10px; }
p { margin-bottom: 12px; line-height: 1.6; }
code { background: #eee; padding: 2px 6px; border-radius: 4px; font-size: 0.95em; }
button { padding: 8px 16px; margin: 6px 4px; background: #42b883; color: white; border: none; border-radius: 6px; cursor: pointer; }
button:hover { background: #369a6e; }
.box { background: #f0faf5; border-left: 4px solid #42b883; padding: 14px 18px; border-radius: 6px; margin-top: 16px; }
</style>