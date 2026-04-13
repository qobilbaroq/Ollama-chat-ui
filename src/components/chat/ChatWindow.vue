<script setup lang="ts">
import ChatInput from './ChatInput.vue'
import ChatTyping from '../ui/ChatTyping.vue'
import { useChatStore } from '@/stores/chatStore'
import { marked } from 'marked'
import { watch, nextTick, ref } from 'vue'
import { useOllama } from '@/stores/useOllama'

function renderMarkdown(content: string) {
  return marked(content) as string
}

const chatStore = useChatStore()
const messagesContainer = ref<HTMLElement | null>(null)
const isUserScrolling = ref(false)
const { isLoading } = useOllama()

function handleScroll() {
    if (!messagesContainer.value) return
    const { scrollTop, scrollHeight, clientHeight} = messagesContainer.value
    isUserScrolling.value = scrollHeight - scrollTop - clientHeight > 100
}

watch(
  () => chatStore.messages,
  async () => {
    if (isUserScrolling.value) return
    await nextTick()
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    }
  },
  { deep: true }
)
</script>

<template>
  <div class="flex-1 flex flex-col h-screen gap-4 pb-6">
      
      <div 
      ref="messagesContainer"
      @scroll="handleScroll" 
      class="flex-1 overflow-y-auto flex flex-col items-center py-6">
      <div class="w-[700px] flex flex-col gap-3">

        <div v-if="chatStore.messages.length === 0" class="flex items-center justify-center py-20">
          <div class="flex flex-col items-center gap-3 text-center">
            <span class="text-4xl">✦</span>
            <p class="text-white/50 text-sm">What's on your mind?</p>
          </div>
        </div>

        <ChatTyping v-if="isLoading"/>
        <div
          v-for="msg in chatStore.messages"
          :key="msg.id"
          :class="msg.role === 'user' ? 'flex justify-end' : 'flex justify-start'"
        >
          <!-- User bubble -->
          <div
            v-if="msg.role === 'user'"
            class="max-w-[60%] px-4 py-3 rounded-2xl rounded-tr-sm text-white text-sm leading-relaxed"
            style="background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.2);"
          >
            {{ msg.content }}
          </div>

          <!-- AI bubble -->
          <div
            v-else
            class="max-w-[60%] px-5 py-4 rounded-2xl rounded-tl-sm text-white text-sm leading-relaxed whitespace-pre-wrap break-words"
            style="background: rgba(20,10,6,0.5); border: 1px solid rgba(255,255,255,0.1);"
          >
            <div class="flex items-center gap-2 mb-2">
              <span class="text-xs text-white/40 tracking-widest uppercase">Ollama</span>
            </div>
            <div v-html="renderMarkdown(msg.content)"></div>
          </div>

        </div>

      </div>
    </div>

    <div class="flex justify-center px-6">
      <ChatInput />
    </div>
  </div>
</template>