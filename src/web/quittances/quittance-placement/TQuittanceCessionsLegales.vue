<script setup lang="ts">
import TButton from '@/composants/forms/TButton.vue'
import TLayoutModule from '@/composants/layout/TLayoutModule.vue'
import { useToast } from '@/composants/toast/useToast'
import { ECRAN_QUITTANCE_TRANCHE, useEcransStore } from '@/services/ecrans/ecrans.store'
import { useQuittancePlacements } from '@/services/quittances/quittance-placement/useQuittancePlacement'
import { useQuittanceTrancheStore } from '@/services/quittances/quittance-tranche/quittance-tranche.store'
import { useQuittanceStore } from '@/services/quittances/quittance/quittance.store'
import { useCessionLegaleStore } from '@/services/referentiel/cession-legale/cession-legale.store'
import type { PaginationParams } from '@/type/pagination'
import CessionsLegales from '@/web/referentiel/cession-legale/CessionsLegales.vue'
import { computed, onBeforeUnmount, ref, watch } from 'vue'
const { success,  warning } = useToast()
const emit = defineEmits<{ 
  (e: 'cession-legale-execute'): void
}>()
const quittanceStore = useQuittanceStore()
const cessionLegaleStore = useCessionLegaleStore()
const quittanceTrancheStore = useQuittanceTrancheStore()
const ecranStore = useEcransStore()

const currentQuittance =  computed(()=>quittanceStore.currentQuittance)
const currentCessionLegale = computed(()=>cessionLegaleStore.currentCessionLegale) 
const policeQuittance = currentQuittance.value?.police
const natureOffre = policeQuittance?.natureOffre
const isQuittanceXs = natureOffre?.isXs
const currentQuittanceTranche =  quittanceTrancheStore.currentQuittanceTranche
const isEcranQuittanceTranche = ecranStore.currentEcran===ECRAN_QUITTANCE_TRANCHE

const params = computed<PaginationParams>(() => ({}))
const {createQuittanceCessionLegale} = useQuittancePlacements(null , null ,params )
// Visible seulement si LES DEUX valeurs sont présentes
const isAfficheBoutonAjout = computed(
  () => !!currentQuittance && !!currentCessionLegale
)
//const isExecuteCessionLegale = ref(false)
const ajoutCessionLegale=async ()=>{
  if(!currentQuittance){
    warning('Vous devez selectionner une quittance svp ...')
    return
  }
  if(!currentCessionLegale){
    warning('Vous devez selectionner une cession légale svp ...')
    return
  }

  if(isQuittanceXs && isEcranQuittanceTranche && !currentQuittanceTranche){
    warning('Vous devez selectionner une tranche pour appliquer la cession ...')
    return
  }
  isPatientez.value=true
  const quittanceTrancheId = 
  isQuittanceXs &&
  isEcranQuittanceTranche &&
  currentQuittanceTranche 
  ? currentQuittanceTranche.id : null  


 const cessionLegaleId = currentCessionLegale.value ? currentCessionLegale.value.id : 0
  const response = await createQuittanceCessionLegale.mutateAsync({
    quittanceId :currentQuittance.value?.id,
    ...(quittanceTrancheId? {quittanceTrancheId}: null ) ,
    cessionLegaleId
  })
  console.warn(' _____  Exécution ajoutCessionLegale')
  console.log(' response:',response)
  success('Cession légale', 'OK')
  isPatientez.value=false
  emit('cession-legale-execute')
}
const isPatientez = ref(false)
let timeoutId: ReturnType<typeof setTimeout> | undefined

watch(
  [() => currentQuittance, () => currentCessionLegale],
  () => {
    console.warn(' ___ TQuittanceCessionsLegales.vue watch ___ ')
    console.log(' isAfficheBoutonAjout:',isAfficheBoutonAjout)
    console.log(' currentCessionLegale?.id:',currentCessionLegale.value?.id)
    
    isPatientez.value = true
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => {
      isPatientez.value = false
    }, 300)
  },
  { flush: 'post' }
)

onBeforeUnmount(() => {clearTimeout(timeoutId) ; cessionLegaleStore.clearSelection()})
</script>

<template>
  <TLayoutModule top-size="25%" :top-fixe="true" :show-left="false" :show-bottom="false">
    <template #header class="flex justify-center">

        <div class="flex justify-center w-full mt-4">
      
            <TButton v-if="currentCessionLegale && !isPatientez" variant="soft" size="2xl" 
                    @click="ajoutCessionLegale" >
              <div class="flex flex-col justify-center mt-4 w-full cursor-pointer" v-if="currentCessionLegale">
                 <p class="uppercase font-extrabold">{{ currentCessionLegale.acteur.raisonSociale }}</p> 
                  <p class="lowercase text-xs italic">Ajouter comme cession légale</p>
               </div>
            </TButton>
         </div>   
     

    </template>

    <template #default>
      <!-- <TPatientez  v-if="isExecuteCessionLegale"/> -->
      <CessionsLegales :masquer-bouton-action="true" />
      
    </template>
  </TLayoutModule>
</template>