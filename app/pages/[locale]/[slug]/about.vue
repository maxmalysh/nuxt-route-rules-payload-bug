<template>
  <div style="padding: 2rem; font-family: sans-serif">
    <h1>{{ route.params.locale }} / {{ route.params.slug }} — About</h1>
    <p>This page uses route rule <code>/:locale/:slug/about</code></p>
    <p>Data fetched at: {{ data?.fetchedAt }}</p>
    <NuxtLink to="/">← Home</NuxtLink>
  </div>
</template>

<script setup>
const route = useRoute()
const { data } = await useFetch('/api/data')
</script>
