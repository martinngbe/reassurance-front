import type { BaseEntity } from '@/type/base-entity'
import type { Quittance } from '../quittance/quittance'
import type { Acteur } from '@/services/acteurs/acteur/acteur'
import type { NaturePlacement } from '@/services/referentiel/nature-placement/nature-placement'
import type { QuittanceTranche } from '../quittance-tranche/quittance-tranche'

export interface QuittancePlacement extends BaseEntity {
  numero: string
  estimationPrime: number 
  tauxCession: number 
  tauxCommission: number 
  commissionFixe: number 
  primeNette?: number

  isAnnule?: boolean

  // Relations
  quittance?: Quittance  | null
  quittanceId?: number  | null

  quittanceTranche?: QuittanceTranche  | null
  quittanceTrancheId?: number  | null


  acteur: Acteur
  acteurId: number

  naturePlacement: NaturePlacement
  naturePlacementId: number

  quittancePlacementAnnule?: QuittancePlacement | null
  quittancePlacementIdAnnule?: number | null
}
export interface QuittanceCessionLegale {
  quittanceId?: number
  quittanceTrancheId?: number
  cessionLegaleId: number
}


export type CreateQuittancePlacementDto = Omit<QuittancePlacement, keyof BaseEntity>;
export type UpdateQuittancePlacementDto = Partial<CreateQuittancePlacementDto>;


export type QuittancePlacementFormData = Partial<Omit<QuittancePlacement, 
    'quittanceId' | 
    'quittanceTrancheId' |
    'acteurId' | 
    'naturePlacementId' |
    'quittancePlacementIdAnnule'
     >> & {
  quittanceId?: number | Quittance | null  ;
  quittanceTrancheId?: number | QuittanceTranche  | null  ;
  acteurId: number | Acteur;
  naturePlacementId: number | NaturePlacement;
  quittancePlacementIdAnnule: number | QuittancePlacement;
};

