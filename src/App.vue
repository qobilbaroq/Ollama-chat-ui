<script setup lang="ts">
  import AppSidebar from '@/components/layout/AppSidebar.vue';
import ChatWindow from '@/components/chat/ChatWindow.vue';

</script>

<template>
  <div class="min-h-screen flex" style="background:  linear-gradient(134deg, #C4622D 0%, #8B3A1E 40%, #1A0D08 100%);"> 

    <div class="absolute inset-0 opacity-20 mix-blend-soft-light pointer-events-none">
      <svg class="w-full h-full">
        <filter id="noiseFilter">
          <feTurbulence 
            type="fractalNoise" 
            baseFrequency="1.5" 
            numOctaves="5" 
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
      </svg>
    </div>

    <AppSidebar/>
    <ChatWindow/>
  </div>
</template>
