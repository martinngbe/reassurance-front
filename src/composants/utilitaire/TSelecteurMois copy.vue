<template>
  <div class="month-selector-container">
    <label for="month-select" class="label">Sélectionnez un mois :</label>
    
    <select id="month-select" v-model="selectedMonth" class="combo-box">
      <option v-for="mois in listeMois" :key="mois.valeur" :value="mois.valeur">
        {{ mois.nom }}
      </option>
    </select>

    <button @click="validerSelection" class="btn-valider">
      Valider
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const emit = defineEmits(['mois-valide']);

const listeMois = [
  { nom: 'Janvier', valeur: 1 },
  { nom: 'Février', valeur: 2 },
  { nom: 'Mars', valeur: 3 },
  { nom: 'Avril', valeur: 4 },
  { nom: 'Mai', valeur: 5 },
  { nom: 'Juin', valeur: 6 },
  { nom: 'Juillet', valeur: 7 },
  { nom: 'Août', valeur: 8 },
  { nom: 'Septembre', valeur: 9 },
  { nom: 'Octobre', valeur: 10 },
  { nom: 'Novembre', valeur: 11 },
  { nom: 'Décembre', valeur: 12 }
];

const dateActuelle = new Date();
const selectedMonth = ref(dateActuelle.getMonth() + 1);

const validerSelection = () => {
  emit('mois-valide', selectedMonth.value);
};
</script>

<style scoped>
/* Variables CSS personnalisables selon ton thème DART LIGHT */
.month-selector-container {
  --ms-background: var(--dart-light-background, #ffffff);
  --ms-text-color: var(--dart-light-text, #333333);
  --ms-border-color: var(--dart-light-border, #cccccc);
  --ms-primary-color: var(--dart-light-primary, #007bff);
  --ms-success-color: var(--dart-light-success, #28a745);
  
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: var(--dart-light-font-family, Arial, sans-serif);
  background-color: var(--ms-background);
  color: var(--ms-text-color);
}

.label {
  font-weight: bold;
  color: var(--ms-text-color);
}

.combo-box {
  padding: 8px 12px;
  border: 1px solid var(--ms-border-color);
  border-radius: var(--dart-light-border-radius, 4px);
  font-size: 14px;
  background-color: var(--ms-background);
  color: var(--ms-text-color);
  cursor: pointer;
  min-width: 150px;
}

.combo-box:focus {
  outline: none;
  border-color: var(--ms-primary-color);
  box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
}

.btn-valider {
  padding: 8px 16px;
  background-color: var(--ms-success-color);
  color: white;
  border: none;
  border-radius: var(--dart-light-border-radius, 4px);
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-valider:hover {
  opacity: 0.9;
}
</style>