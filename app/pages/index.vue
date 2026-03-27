<template>
  <div style="padding: 2rem; font-family: sans-serif">
    <h1>Route Rules Payload Bug Reproduction</h1>

    <h2>❌ Single dynamic segment (broken)</h2>
    <p>These links use <code>/:slug/about</code> — payload.json 404s on client navigation:</p>
    <ul>
      <li><NuxtLink to="/travel/about">Travel — About</NuxtLink></li>
      <li><NuxtLink to="/cooking/about">Cooking — About</NuxtLink></li>
    </ul>

    <h2>✅ Two dynamic segments (works)</h2>
    <p>These links use <code>/:locale/:slug/about</code> — payload.json loads fine:</p>
    <ul>
      <li><NuxtLink to="/en/travel/about">EN / Travel — About</NuxtLink></li>
      <li><NuxtLink to="/en/cooking/about">EN / Cooking — About</NuxtLink></li>
    </ul>
  </div>
</template>
