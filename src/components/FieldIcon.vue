<script setup>
defineProps({field:String,size:{type:Number,default:44}})
</script>

<template>
<!-- The menu keeps the same silhouettes at 16px. The full-size drawings snap to a 24px grid. -->
<svg :width="size" :height="size" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true" class="subject-icon">
 <g v-if="field==='money'">
  <path fill="#573e29" d="M8 1h8v1h3v2h2v3h2v10h-2v3h-2v2h-3v1H8v-1H5v-2H3v-3H1V7h2V4h2V2h3z"/>
  <path fill="#ca7937" d="M8 3h8v1h3v3h2v10h-2v2h-3v2H8v-2H5v-2H3V7h2V4h3z"/>
  <path fill="#f4bd46" d="M8 3h8v1h2v3h2v8h-2v3h-2v1H8v-1H6v-2H4V7h2V4h2z"/>
  <path fill="#fff0a8" d="M7 4h8v1H8v1H7v2H5v6H4V7h2V5h1z"/>
  <path fill="#764323" d="M11 5h2v2h3v2h-6v2h5v1h1v4h-1v1h-2v2h-2v-2H8v-2h6v-2H9v-1H8V8h1V7h2z"/>
 </g>
 <g v-else-if="field==='international'">
  <path fill="#244352" d="M8 1h8v1h3v2h2v3h2v10h-2v3h-2v2h-3v1H8v-1H5v-2H3v-3H1V7h2V4h2V2h3z"/>
  <path fill="#65afd2" d="M8 3h8v1h3v3h2v10h-2v2h-3v2H8v-2H5v-2H3V7h2V4h3z"/>
  <path fill="#397aa4" d="M19 10h2v7h-2v2h-3v2H8v-2h6v-1h3v-3h2z"/>
  <path fill="#a7cc6f" d="M6 4h3V3h4v2h-2v2H9v2H6v2h3v2h2v3H9v3H7v-3H6v-3H4v-2H3V7h2V5h1zM16 5h3v3h2v2h-4v2h-2v-2h-2V7h3zM14 13h3v2h2v2h-4v-1h-2v-2h1z"/>
  <path fill="#e2f0ba" d="M7 4h3v1H8v1H6V5h1zM5 7h1v2H5z"/>
 </g>
 <g v-else-if="field==='corporate'">
  <path fill="#304254" d="M1 21h2V9h5V4h4V1h2v3h4v7h3v10h2v2H1z"/>
  <path fill="#7298a7" d="M5 11h3v10H5zM10 6h6v15h-6zM18 13h1v8h-1z"/>
  <path fill="#b9d4d3" d="M10 6h2v15h-2zM5 11h1v10H5z"/>
  <path fill="#294554" d="M11 8h4v2h-4zM11 12h4v2h-4zM12 17h3v4h-3zM6 13h2v2H6zM6 17h2v2H6z"/>
  <path fill="#ffe19a" d="M11 8h2v2h-2zM13 12h2v2h-2zM6 17h1v2H6z"/>
 </g>
 <g v-else>
  <path fill="#284b47" d="M1 2h2v18h20v2H1z"/>
  <template v-if="field==='micro'">
   <path fill="#bc5838" d="M5 3h2v2H5zM7 5h2v2H7zM9 7h2v2H9zM11 9h2v2h-2zM13 11h2v2h-2zM15 13h2v2h-2zM17 15h2v2h-2zM19 17h2v2h-2z"/>
   <path fill="#20856a" d="M6 18v-6h1V9h2V7h3V5h4V4h6v2h-5v1h-4v2h-3v2H9v3H8v4z"/>
   <path fill="#253d3a" d="M8 6h4v4H8z"/>
  </template>
  <template v-else-if="field==='macro'">
   <path fill="#79b095" d="M5 14h3v5H5zM10 10h3v9h-3zM15 12h3v7h-3zM20 7h3v12h-3z"/>
   <path fill="#27594e" d="M5 10h2v2H5zM7 8h2v2H7zM9 6h2v2H9zM11 5h2v2h-2zM13 7h3v2h-3zM16 5h2v2h-2zM18 3h2v2h-2zM20 1h3v3h-3z"/>
   <path fill="#d97841" d="M20 1h3v3h-3z"/>
  </template>
  <template v-else>
   <path fill="#8a79ab" d="M4 17h3v2H4zM7 15h2v2H7zM9 13h2v2H9zM11 11h2v2h-2zM13 9h2v2h-2zM15 7h2v2h-2zM17 5h2v2h-2zM19 3h3v2h-3z"/>
   <path fill="#435782" d="M5 11h3v3H5zM10 6h3v3h-3zM11 16h3v3h-3zM18 10h3v3h-3z"/>
   <path fill="#d77d46" d="M14 8h3v3h-3z"/>
  </template>
 </g>
</svg>
</template>
