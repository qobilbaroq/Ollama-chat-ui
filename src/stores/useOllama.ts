import { ref } from 'vue'
import { useChatStore } from './chatStore'

export function useOllama() {
  const chatStore = useChatStore()
  const isLoading = ref(false)
  const error = ref<string | null>(null)
  const model = ref('qwen3.5:0.8b')
  const streamReader = ref<ReadableStreamDefaultReader<Uint8Array> | null>(null)

  async function stopGeneration() {
    if (streamReader.value) {
      await streamReader.value.cancel()
      streamReader.value = null
      isLoading.value = false
    }
  }

  async function sendMessage(content: string) {
    if (!content.trim() || isLoading.value) return

    if (!chatStore.activeChat) {
      chatStore.createChat()
    }

    chatStore.addMessage('user', content)
    chatStore.addMessage('assistant', '')
    isLoading.value = true
    error.value = null

    try {
      const response = await fetch('http://localhost:11434/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: model.value,
          messages: chatStore.messages
            .filter(m => m.content !== '')
            .map(m => ({ role: m.role, content: m.content })),
          stream: true,
          think: false,
          keep_alive: 0
        })
      })

      if (!response.ok) {
        throw new Error(`Ollama error: ${response.statusText}`)
      }

      streamReader.value = response.body?.getReader() ?? null

      if (!streamReader.value) throw new Error('No response body')

      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await streamReader.value.read()
        if (done) break

        const text = decoder.decode(value)
        const lines = text.split('\n').filter(Boolean)

        for (const line of lines) {
          try {
            const json = JSON.parse(line)
            const chunk = json.message?.content
            if (chunk) {
              chatStore.updateLastAssistantMessage(chunk)
            }
          } catch {
            // skip
          }
        }
      }

    } catch (err: any) {
      error.value = err.message ?? 'Something went wrong'
      const messages = chatStore.activeChat?.messages ?? []
      const last = messages[messages.length - 1]
      if (last?.role === 'assistant' && last.content === '') {
        chatStore.activeChat!.messages.pop()
      }
    } finally {
      isLoading.value = false
      streamReader.value = null
    }
  }

  return {
    sendMessage,
    stopGeneration,
    isLoading,
    error,
    model
  }
}