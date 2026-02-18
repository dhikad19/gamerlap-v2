<template>
  <n-card style="width: 360px">
    <n-h2>Login</n-h2>
    <n-input placeholder="Email" />
    <n-input type="password" placeholder="Password" style="margin-top: 12px" />
    <n-button type="primary" block style="margin-top: 16px">
      Login
    </n-button>
  </n-card>
</template>

<script setup>
definePageMeta({
  layout: 'auth'
})
</script>
