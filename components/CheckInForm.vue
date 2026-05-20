<template>
  <div class="max-w-md mx-auto">
    <div class="bg-white rounded-2xl shadow-2xl p-8">
      <h2 class="text-2xl font-bold text-center text-gray-800 mb-8">
        Ingresa tu nombre
      </h2>

      <div class="space-y-4 mb-8">
        <div>
          <label class="block text-sm font-medium text-gray-600 mb-1">Nombre</label>
          <input
            v-model="firstName"
            type="text"
            placeholder="Nombre"
            class="w-full text-xl px-4 py-4 border-2 rounded-xl focus:outline-none focus:border-gray-500 transition-colors"
            :class="firstName.trim() ? 'border-green-400' : 'border-gray-300'"
            autocomplete="off"
            autocorrect="off"
            spellcheck="false"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-600 mb-1">Apellido</label>
          <input
            v-model="lastName"
            type="text"
            placeholder="Apellido"
            class="w-full text-xl px-4 py-4 border-2 rounded-xl focus:outline-none focus:border-gray-500 transition-colors"
            :class="lastName.trim() ? 'border-green-400' : 'border-gray-300'"
            autocomplete="off"
            autocorrect="off"
            spellcheck="false"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-600 mb-1">Número de Grupo</label>
          <input
            v-model="group"
            type="text"
            placeholder="Ej: 1, 2, A"
            class="w-full text-xl px-4 py-4 border-2 rounded-xl focus:outline-none focus:border-gray-500 transition-colors"
            :class="group.trim() ? 'border-green-400' : 'border-gray-300'"
            autocomplete="off"
            autocorrect="off"
            spellcheck="false"
          />
        </div>
      </div>

      <div v-if="isFormValid" class="bg-gray-50 rounded-xl p-4 mb-6 text-center">
        <p class="text-gray-500 text-sm mb-1">Sticker para:</p>
        <p class="text-xl font-bold text-gray-800">
          {{ firstName.trim().toUpperCase() }} {{ lastName.trim().toUpperCase() }}
        </p>
        <p v-if="group.trim()" class="text-sm font-semibold text-gray-500 mt-1 uppercase tracking-wide">
          {{ group.trim().toUpperCase() }}
        </p>
      </div>

      <button
        :disabled="!isFormValid"
        class="w-full py-5 rounded-xl text-xl font-bold transition-all duration-200"
        :class="isFormValid
          ? 'bg-gray-900 hover:bg-gray-700 text-white shadow-lg active:scale-95'
          : 'bg-gray-200 text-gray-400 cursor-not-allowed'"
        @click="handleSubmit"
      >
        Generar Sticker
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { AttendeeData } from '~/composables/usePrint'

const emit = defineEmits<{
  submit: [data: AttendeeData]
}>()

const firstName = ref('')
const lastName = ref('')
const group = ref('')

const isFormValid = computed(() =>
  firstName.value.trim() !== '' && lastName.value.trim() !== '' && group.value.trim() !== ''
)

const handleSubmit = () => {
  if (!isFormValid.value) return
  emit('submit', {
    firstName: firstName.value.trim(),
    lastName: lastName.value.trim(),
    group: group.value.trim(),
  })
}

const resetForm = () => {
  firstName.value = ''
  lastName.value = ''
  group.value = ''
}

defineExpose({ resetForm })
</script>
