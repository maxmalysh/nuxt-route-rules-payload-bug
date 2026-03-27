<template>
  <div style="padding: 2rem; font-family: sans-serif">
    <h1>{{ route.params.coin }} — Coin Page</h1>
    <NuxtLink to="/">← Home</NuxtLink>
    &nbsp;|&nbsp;
    <NuxtLink :to="`/${route.params.coin}/about`">About</NuxtLink>
  </div>
</template>

<script setup>
const route = useRoute()
</script>
