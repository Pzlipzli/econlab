<script setup>
// Preserve the approved composition, with the riverside tree removed in its source layer.
import {exteriorLayout} from '../townExteriorLayout.js'
const news=exteriorLayout.newsroom.artworkBox
</script>
<template><g><image href="/assets/town-v3/exterior-map.png" width="2000" height="1600"/><svg :x="news[0]" :y="news[1]" :width="news[2]-news[0]" :height="news[3]-news[1]" viewBox="188 13 779 1309" preserveAspectRatio="none" overflow="hidden"><image href="/assets/town-v3/creek-gazette.png" width="1170" height="1344"/></svg></g></template>
