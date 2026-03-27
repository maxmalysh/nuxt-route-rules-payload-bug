<template>
  <div style="padding: 2rem; font-family: sans-serif">
    <h1>Route Rules Payload Bug Reproduction</h1>

    <h2>❌ Single dynamic segment (broken)</h2>
    <p>These links use <code>/:coin/about</code> — payload.json 404s on client navigation:</p>
    <ul>
      <li><NuxtLink to="/btc/about">BTC About</NuxtLink></li>
      <li><NuxtLink to="/eth/about">ETH About</NuxtLink></li>
    </ul>

    <h2>✅ Two dynamic segments (works)</h2>
    <p>These links use <code>/:locale/:coin/about</code> — payload.json loads fine:</p>
    <ul>
      <li><NuxtLink to="/en/btc/about">EN / BTC About</NuxtLink></li>
      <li><NuxtLink to="/en/eth/about">EN / ETH About</NuxtLink></li>
    </ul>
  </div>
</template>
