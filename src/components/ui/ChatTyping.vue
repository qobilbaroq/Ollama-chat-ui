<template>
    <div class="flex justify-start">
        <div
            class="px-5 py-4 rounded-2xl rounded-tl-sm text-white text-sm "
            style="background: rgba(20,10,6,0.5); border: 1px solid rgba(255,255,255,0.1);"
        >
            <div class="flex items-center gap-2 mb-2">
              <span class="text-xs text-white/40 tracking-widest uppercase">Ollama</span>
            </div>
            <div class="flex items-center gap-1.5">
                <span class="w-1.5 h-1.5 rounded-full bg-white/50 dot-1"></span>
                <span class="w-1.5 h-1.5 rounded-full bg-white/50 dot-2"></span>
                <span class="w-1.5 h-1.5 rounded-full bg-white/50 dot-3"></span>
            </div>
        </div>
    </div>
</template>

<style scoped>
@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
    opacity: 1;
  }
  50% {
    transform: translateY(-8px);
    opacity: 0.7;
  }
}

.dot-1 {
  animation: bounce 1.4s infinite;
}

.dot-2 {
  animation: bounce 1.4s infinite;
  animation-delay: 0.2s;
}

.dot-3 {
  animation: bounce 1.4s infinite;
  animation-delay: 0.4s;
}
</style>