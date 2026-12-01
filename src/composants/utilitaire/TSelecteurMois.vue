<template>
  <div class="flex flex-col gap-3">
     <!-- Slot header -->
    <slot name="header" />
    
    <TSelect
      v-model="selectedMonth"
      :options="listeMois"
      label="Mois"
      placeholder="Choisir un mois"
    />
    
    <TButton variant="solid" @click="validerSelection">
      Valider
    </TButton>

     <!-- Slot header -->
    <slot name="header" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import TButton from '../forms/TButton.vue'
import TSelect from '../forms/TSelect.vue'
import type { OptionsInput } from '../forms/common'

const emit = defineEmits<{
  (e: 'mois-valide', mois: number): void
}>()

const listeMois: OptionsInput<number> = [
  { label: 'Janvier', value: 1 },
  { label: 'Février', value: 2 },
  { label: 'Mars', value: 3 },
  { label: 'Avril', value: 4 },
  { label: 'Mai', value: 5 },
  { label: 'Juin', value: 6 },
  { label: 'Juillet', value: 7 },
  { label: 'Août', value: 8 },
  { label: 'Septembre', value: 9 },
  { label: 'Octobre', value: 10 },
  { label: 'Novembre', value: 11 },
  { label: 'Décembre', value: 12 },
]

const dateActuelle = new Date()
const selectedMonth = ref<number | null>(dateActuelle.getMonth() + 1)

const validerSelection = () => {
  if (selectedMonth.value === null) return
  emit('mois-valide', selectedMonth.value)
}
</script>