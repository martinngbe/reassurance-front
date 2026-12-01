import { apiClient } from '@/api/api-client'
import type { IResponse, PaginationParams } from '@/type/pagination'
import type {
 
  CreateQuittanceTrancheDto,
  UpdateQuittanceTrancheDto,
} from './quittance-tranche'

const BASE = '/quittance-tranche'

export const quittanceTrancheApi = {
  getAll: (params: PaginationParams = {}) =>
    apiClient.get<IResponse>(BASE, { params }).then((r) => r.data),

  getById: (id: number) =>
    apiClient.get<IResponse>(`${BASE}/${id}`).then((r) => r.data.data),

  getCumul: (quittanceId: number) =>
    apiClient.get<IResponse>(`${BASE}/cumul-prime/${quittanceId}`).then((r) => r.data),

  
  create: (data: CreateQuittanceTrancheDto) =>
    apiClient.post<IResponse>(BASE, data).then((r) => r.data.data),

  update: (id: number, data: UpdateQuittanceTrancheDto) =>
    apiClient.patch<IResponse>(`${BASE}/${id}`, data).then((r) => r.data.data),

      // ⭐ NOUVELLES MÉTHODES POUR LE PDF
  printOne: (id: number) => {
    return apiClient.get(`${BASE}/${id}/print`, {
      responseType: 'blob', // Très important pour le binaire
    }).then((r) => r.data)
  },


  delete: (id: number) =>
    apiClient.delete<void>(`${BASE}/${id}`).then((r) => r.data),
}