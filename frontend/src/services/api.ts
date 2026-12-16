import axios from 'axios'
import type { ModelInfo, WildfirePrediction } from '../types'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 30000,
  headers: { Accept: 'application/json' },
})

export const endpoints = {
  health: '/health',
  modelInfo: '/model/info',
  predict: '/predict',
}

export const checkBackendHealth = async () => {
  const response = await api.get<{ status: string; service: string }>(
    endpoints.health,
  )
  return response.data
}

export const getModelInfo = async () => {
  const response = await api.get<ModelInfo>(endpoints.modelInfo)
  return response.data
}

export const predictWildfire = async (file: File, signal?: AbortSignal) => {
  const formData = new FormData()
  formData.append('file', file)

  const response = await api.post<WildfirePrediction>(
    endpoints.predict,
    formData,
    { signal },
  )
  return response.data
}

export function getApiErrorMessage(error: unknown) {
  if (axios.isAxiosError<{ detail?: string }>(error)) {
    const detail = error.response?.data?.detail
    return typeof detail === 'string' && detail.trim()
      ? detail
      : error.message || 'The API request failed.'
  }

  return error instanceof Error
    ? error.message
    : 'An unexpected error occurred.'
}

export default api
