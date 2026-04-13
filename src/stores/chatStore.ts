import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

export interface Message {
    id: string
    role: 'user' | 'assistant';
    content:  string
    createdAt: Date
}

export interface Chat {
    id: string
    title: string
    messages: Message[]
    createdAt: Date
}

export const useChatStore = defineStore('chat', () => {

    const chats = ref<Chat[]>([])
    const activeChatId = ref<string | null>(null)

    const activeChat = computed(() => 
        chats.value.find(c => c.id === activeChatId.value) ?? null
    )

    const messages = computed(() => 
        activeChat.value?.messages ?? []
    )

    function createChat() {
        const newChat: Chat = {
            id: crypto.randomUUID(),
            title: 'New Chat',
            messages: [],
            createdAt: new Date()
        }

        chats.value.push(newChat)
        activeChatId.value = newChat.id
    }

    function setActiveChat(id: string) {
        activeChatId.value = id
    }

    function addMessage(role: 'user' | 'assistant', content: string) {
        if (!activeChat.value) return

        const message: Message = {
            id: crypto.randomUUID(),
            role,
            content,
            createdAt: new Date()
        }

        activeChat.value.messages.push(message)

        if (role === 'user' && activeChat.value.messages.length === 1) {
            activeChat.value.title = content.slice(0, 30) + (content.length > 30 ? '...' : '')
        }
    }

    function updateLastAssistantMessage(chunk: string) {
        if (!activeChat.value) return

        const messages = activeChat.value.messages
        const last = messages[messages.length - 1]

        if (last?.role === 'assistant') {
            last.content += chunk
        }
    }

    function clearChat() {
        if (!activeChat.value) return
        activeChat.value.messages = []
    }

    function deleteChat(id: string) {
        chats.value = chats.value.filter(c => c.id !== id)
        activeChatId.value = chats.value[0]?.id ?? null
    }

    return {
        chats,
        activeChatId,
        activeChat,
        messages,
        createChat,
        setActiveChat,
        addMessage,
        updateLastAssistantMessage,
        clearChat,
        deleteChat
    }
})