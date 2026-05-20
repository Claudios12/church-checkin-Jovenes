<template>
  <div class="min-h-screen bg-black py-8 px-4">
    <header class="text-center mb-8">
      <h1 class="text-4xl font-bold text-white uppercase tracking-wide">
        Divergente
      </h1>
      <p class="text-lg text-gray-300 mt-1 italic">"No somos como el mundo"</p>
      <p class="text-sm text-gray-500 mt-1">23 de Mayo</p>
    </header>

    <main>
      <CheckInForm
        v-if="!showPreview"
        ref="formRef"
        @submit="handleSubmit"
      />

      <StickerPreview
        v-else
        :attendee-data="attendeeData!"
        @reset="handleReset"
      />
    </main>

    <footer class="text-center mt-12 text-gray-600">
      <p class="text-xs opacity-40">Hecho por Christian Donado &amp; Cima Iglesia</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import type { AttendeeData } from '~/composables/usePrint'

const showPreview = ref(false)
const attendeeData = ref<AttendeeData | null>(null)
const formRef = ref<any>(null)

const handleSubmit = (data: AttendeeData) => {
  attendeeData.value = data
  showPreview.value = true
}

const handleReset = () => {
  showPreview.value = false
  attendeeData.value = null
  if (formRef.value) {
    formRef.value.resetForm()
  }
}

useHead({
  title: 'Divergente – Check-in Jóvenes',
})
</script>

<style>
body {
  overflow-x: hidden;
  -webkit-user-select: none;
  user-select: none;
}
* {
  -webkit-tap-highlight-color: transparent;
}
body {
  -webkit-touch-callout: none;
}
</style>
