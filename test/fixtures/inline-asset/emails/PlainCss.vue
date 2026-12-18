<script setup lang="ts">
import brandCss from '~/emails/css/brand.css'
</script>

<template>
  <EHtml>
    <EHead>
      <EStyle>{{ brandCss }}</EStyle>
    </EHead>
    <EBody>
      <EContainer>
        <EText style="color: var(--brand-color);">
          Plain CSS import test
        </EText>
      </EContainer>
    </EBody>
  </EHtml>
</template>
