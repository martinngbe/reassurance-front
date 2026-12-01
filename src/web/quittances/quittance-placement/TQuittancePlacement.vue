<script setup lang="ts">
import TLayoutModule from '@/composants/layout/TLayoutModule.vue';

import QuittancePlacements from './QuittancePlacements.vue';
import TFicheQuittancePlacement from './fiche/ TFicheQuittancePlacement.vue';
import { computed, ref, watch } from 'vue';
import { useQuittanceStore } from '@/services/quittances/quittance/quittance.store.ts';
import { useCumulTauxCession } from '@/services/quittances/quittance-placement/useCumulTauxCession.ts';
import TPatientez from '@/composants/utilitaire/TPatientez.vue';
import TQuittanceCessionsLegales from './TQuittanceCessionsLegales.vue';
import { ECRAN_QUITTANCE_TRANCHE, useEcransStore } from '@/services/ecrans/ecrans.store.ts';
import TSelectionnezQuittance from '@/composants/utilitaire/TSelectionnezQuittance.vue';
import { useQuittanceTrancheStore } from '@/services/quittances/quittance-tranche/quittance-tranche.store.ts';
import TSelectionnez from '@/composants/utilitaire/TSelectionnez.vue';

const quittanceStore = useQuittanceStore();
const quittanceTrancheStore = useQuittanceTrancheStore()

const currentQuittance = computed(() => quittanceStore.currentQuittance);
const currentQuittanceTranche = computed(()=>quittanceTrancheStore.currentQuittanceTranche)
const quittanceIdRef = computed(() => currentQuittance.value?.id ?? null)
const policeQuittance = currentQuittance.value?.police
const natureOffre = policeQuittance?.natureOffre
const isQuittanceXs = computed(()=>natureOffre?.isXs) 
const ecranStore = useEcransStore()
const isEcranTrancheXs = computed(()=>ecranStore.currentEcran === ECRAN_QUITTANCE_TRANCHE) 
const messageXs = ref('La sécurité des quittances XS se fait via les Tranches de la dite quittance')

const isSecuritePourQuittanceXs = currentQuittance.value && isQuittanceXs && isEcranTrancheXs
const {
  //tauxAccepte,
  cumulTauxCession,
  // tauxDisponible,
  // isCumulDepasse,
  // nombrePlacementsActifs
} = useCumulTauxCession(quittanceIdRef)

const isExecuteCessionLegale = ref(false)
const onCessionLegaleExecute = ()=>{
     actualiseQuittancePlacement()
}
const props = defineProps<{
  isFormulaireSaisie?: boolean
}>()
const largeurGauche = computed(()=> props.isFormulaireSaisie? "35%" :"0%")
const isPatientez = ref(false)
let searchTimeout: number | undefined
const actualiseFiche=()=>{
    isPatientez.value=true
    window.clearTimeout(searchTimeout)
    searchTimeout = window.setTimeout(() => {
            isPatientez.value=false
    }, 300)
}

console.warn(' ___ TQuittancePlacement.vue     ___ ')
console.log('props.isFormulaireSaisie:', props.isFormulaireSaisie)
const actualiseQuittancePlacement=()=>{
    isExecuteCessionLegale.value=true
    window.clearTimeout(searchTimeout)
    searchTimeout = window.setTimeout(() => {
            isExecuteCessionLegale.value=false
    }, 300)
}

</script>


<template>
  <TSelectionnez :message="messageXs" v-if="props.isFormulaireSaisie && isQuittanceXs && !isEcranTrancheXs "/> 

  <TLayoutModule v-else
    :show-bottom="false"
    left-size= "35%"
    :show-left="props.isFormulaireSaisie"
    :show-top="false"
    >    
        <template #left v-if="props.isFormulaireSaisie">
                <TLayoutModule
                :show-bottom="false"
                topSize="35%"
                :show-left="false"
                >
                    <template  #header>
                              <TFicheQuittancePlacement  v-if="currentQuittance && !( isPatientez || isExecuteCessionLegale)"/>           
                              <TPatientez v-else-if="isPatientez"/> 
                              <TSelectionnezQuittance v-else/>                              
                    </template>
                    <template #default>
                          <TSelectionnez  message="Aucune tranche sélectionné ..."
                              v-if="isSecuritePourQuittanceXs && !currentQuittanceTranche"/>
                          <TQuittanceCessionsLegales v-else @cession-legale-execute="onCessionLegaleExecute"/>
                    </template>
                </TLayoutModule>
        </template>
        <template #default>
              <TPatientez v-if="isExecuteCessionLegale"/>
              <TSelectionnez  message="Vous devez sélectionner une tranche svp ..."
                v-else-if="isSecuritePourQuittanceXs && !currentQuittanceTranche"/>
              <QuittancePlacements @form-success="actualiseFiche" v-else/>
        </template>

  </TLayoutModule>

</template>