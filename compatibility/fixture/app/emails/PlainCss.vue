<script setup lang="ts">
// A plain CSS import, without `?inline`, in a template only the server imports (#86).
import css from '~/emails/assets/plain.css'
</script>

<template>
  <EHtml>
    <EHead>
      <EStyle>{{ css }}</EStyle>
    </EHead>
    <EBody>
      <EText>Plain CSS</EText>
    </EBody>
  </EHtml>
</template>
