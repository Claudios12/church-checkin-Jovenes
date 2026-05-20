<template>
  <div class="max-w-2xl mx-auto">
    <h2 class="text-2xl font-bold text-center text-white mb-6">
      Vista previa del sticker
    </h2>

    <div class="flex justify-center mb-8">
      <div class="sticker-preview">
        <img class="sticker-bg" src="/etiqueta-deeper-divergente.png" alt="" />
        <div class="overlay">
          <p class="teen-name">{{ nameDisplay }}</p>
          <p class="grupo-label">GRUPO</p>
          <p class="grupo-number">{{ props.attendeeData.group.toUpperCase() }}</p>
        </div>
      </div>
    </div>

    <p class="text-center text-gray-400 text-sm mb-6">
      1 sticker por joven
    </p>

    <div class="flex gap-4 justify-center">
      <button
        class="px-8 py-4 rounded-xl text-lg font-bold bg-gray-700 hover:bg-gray-600 text-white transition-all active:scale-95"
        @click="emit('reset')"
      >
        Cancelar
      </button>
      <button
        class="px-10 py-4 rounded-xl text-lg font-bold bg-gray-900 hover:bg-gray-700 text-white shadow-lg transition-all active:scale-95"
        :disabled="isPrinting"
        @click="handlePrint"
      >
        {{ isPrinting ? `Reiniciando en ${countdown}s...` : 'Imprimir Etiqueta' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { AttendeeData } from '~/composables/usePrint'

const props = defineProps<{
  attendeeData: AttendeeData
}>()

const emit = defineEmits<{
  reset: []
}>()

const config = useRuntimeConfig()
const autoResetSeconds = parseInt(config.public.autoResetSeconds as string) || 5

const { printSticker } = usePrint()

const isPrinting = ref(false)
const countdown = ref(autoResetSeconds)

const nameDisplay = computed(() =>
  `${props.attendeeData.firstName.toUpperCase()} ${props.attendeeData.lastName.toUpperCase()}`
)

const handlePrint = () => {
  printSticker(props.attendeeData)
  isPrinting.value = true
  countdown.value = autoResetSeconds

  const interval = setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) {
      clearInterval(interval)
      emit('reset')
    }
  }, 1000)
}
</script>

<style scoped>
/* Preview scale: 101.6mm → 384px, 50.8mm → 192px (landscape) */
.sticker-preview {
  width: 384px;
  height: 192px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 4px 24px rgba(255, 255, 255, 0.15);
  position: relative;
  overflow: hidden;
}

.sticker-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.overlay {
  position: absolute;
  left: 50%;
  right: 25%;
  top: 20%;
  bottom: 20%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  text-align: center;
  overflow: hidden;
  transform: rotate(-90deg);
}

.teen-name {
  font-size: 16px;
  font-weight: bold;
  color: #111;
  text-transform: uppercase;
  line-height: 1.1;
  word-break: break-word;
  overflow-wrap: break-word;
  max-width: 100%;
}

.grupo-label {
  font-size: 10px;
  font-weight: bold;
  color: #444;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-top: auto;
}

.grupo-number {
  font-size: 26px;
  font-weight: bold;
  color: #111;
  line-height: 1;
}
</style>
