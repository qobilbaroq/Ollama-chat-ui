<script setup lang="ts">
import { h, ref } from 'vue'
import { useOllama } from '@/stores/useOllama'

const { sendMessage, isLoading, error , stopGeneration } = useOllama()
const input = ref('')

const textarea = ref<HTMLTextAreaElement | null>(null)

const autoResize = (e: Event) => {
  const el = e.target as HTMLTextAreaElement

  el.style.height = 'auto'
  el.style.height = el.scrollHeight + 'px'

  if (el.scrollHeight > 200) {
    el.style.height = '200px'
    el.style.overflowY = 'auto'
  } else {
    el.style.overflowY = 'hidden'
  }
}

async function handleSend() {
  if (!input.value.trim()) return
  const msg = input.value
  input.value = ''
  await sendMessage(msg)
}

function handleEnter(e: KeyboardEvent) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    handleSend()
  }
}
</script>

<template>
  <div class="flex flex-col w-[700px] gap-2">
    
    <div class="relative">
      <textarea 
        ref="textarea"
        v-model="input"
        @input="autoResize"
        @keydown="handleEnter"
        class="w-full min-h-[80px] max-h-[200px] px-5 pr-14 py-4 rounded-xl text-white bg-white/20 focus:outline-none resize-none overflow-hidden"
        style="transition: height 0.1s ease"
        placeholder="Type your message here..."
      ></textarea>

      <div 
        @click="isLoading ? stopGeneration() : handleSend()"
        class="absolute right-4 top-1/2 -translate-y-1/2 text-white cursor-pointer"
        :class="isLoading ? 'opacity-30 cursor-not-allowed' : ''">
        <span v-if="isLoading" class="text-lg">■</span>
        <span v-else class="text-lg">➤</span>
      </div>
    </div>

    <div class="flex gap-2">
      <label class="px-4 py-2 bg-white/20 rounded-lg text-white hover:bg-white/30 cursor-pointer">
        + Add File
        <input type="file" class="hidden">
      </label>
    </div>

    <p v-if="error" class="text-red-400 text-xs px-1">{{ error }}</p>

  </div>
</template>