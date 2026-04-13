<script setup>
import { useChatStore } from '@/stores/chatStore';

const chatStore = useChatStore()

</script>

<template>
  <aside class="w-50 min-h-screen flex flex-col text-white px-8 py-7 gap-6">
    <!-- Logo -->
    <div class="flex items-center gap-2 pb-6">
      <span class="text-xl">✦</span>
      <span class="font-semibold text-base">OllamaChat</span>
    </div>

    <!-- New Chat -->
    <button 
      @click="chatStore.createChat()"
      class="flex items-center gap-1.5 text-sm font-medium">
        <span class="text-lg leading-none">+</span>
        New Chat
    </button>

    <!-- History -->
    <nav class="flex-1 flex flex-col gap-1">
      <span class="text-sm tracking-[0.15em] text-white/50">Chat</span>
      <ul class="flex flex-col gap-1">

        <li v-if="chatStore.chats.length === 0" class="text-white/80 text-sm font-semibold">
          No chats yet
        </li>

        <li
          v-for="chat in chatStore.chats"
          :key="chat.id"
          @click="chatStore.setActiveChat(chat.id)"
          :class="[
            'group flex items-center justify-between text-sm px-2 py-1.5 rounded-lg cursor-pointer truncate transition-all duration-200',
            chat.id === chatStore.activeChatId
              ? 'text-white font-semibold bg-white/10'
              : 'text-white/60 hover:text-white/90 hover:bg-white/5'
          ]"
        >
        <span class="truncate"> {{  chat.title || 'Untitled Chat' }}</span>
        <span
          @click.stop="chatStore.deleteChat(chat.id)"
          class="opacity-0 group-hover:opacity-100 text-white/40 hover:text-white/80 text-xs px-1 transition-all duration-200">
          ✕</span>
        </li>
      </ul>
    </nav>

    <!-- Settings -->
    <button class="flex items-center">
      <span class="text-sm font-medium">Settings</span>
    </button>
  </aside>
</template>

<style scoped></style>