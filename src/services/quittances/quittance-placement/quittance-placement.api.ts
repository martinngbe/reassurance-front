import { apiClient } from '@/api/api-client'
import type { IResponse, PaginationParams } from '@/type/pagination'
import type {
  QuittancePlacement,
  CreateQuittancePlacementDto,
  UpdateQuittancePlacementDto,
  QuittanceCessionLegale,
} from './quittance-placement'

const BASE = '/quittance-placement'

export const quittancePlacementApi = {
  getAll: (params: PaginationParams = {}) =>
    apiClient.get<IResponse>(BASE, { params }).then((r) => r.data),

  getById: (id: number) =>
    apiClient.get<IResponse>(`${BASE}/${id}`).then((r) => r.data.data),

  create: (data: CreateQuittancePlacementDto) =>
    apiClient.post<IResponse>(BASE, data).then((r) => r.data.data),

  // createCessionLegale: (data: QuittanceCessionLegale) =>
  //   apiClient.post<IResponse>(`${BASE}/cession-legale/${data.quittanceId}/${data.cessionLegaleId}`, {}).then((r) => r.data.data),
  // {} le body du post ne contient aucune donnée
  createCessionLegale: async (data: QuittanceCessionLegale) => {
    const quittanceTrancheId = data.quittanceTrancheId ?? 0;    
    return apiClient.post<IResponse>(
      `${BASE}/cession-legale/${data.quittanceId}/${quittanceTrancheId}/${data.cessionLegaleId}`,
      {}
    ).then((r) => r.data.data);
  },

  update: (id: number, data: UpdateQuittancePlacementDto) =>
    apiClient.put<IResponse>(`${BASE}/${id}`, data).then((r) => r.data.data),

  delete: (id: number) =>
    apiClient.delete<void>(`${BASE}/${id}`).then((r) => r.data),
}