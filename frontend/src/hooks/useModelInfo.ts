import { useEffect, useState } from 'react'
import { getApiErrorMessage, getModelInfo } from '../services/api'
import type { ModelInfo } from '../types'

export default function useModelInfo() {
  const [modelInfo, setModelInfo] = useState<ModelInfo | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    let isCurrent = true

    getModelInfo()
      .then((model) => {
        if (isCurrent) setModelInfo(model)
      })
      .catch((error: unknown) => {
        if (isCurrent) setErrorMessage(getApiErrorMessage(error))
      })
      .finally(() => {
        if (isCurrent) setIsLoading(false)
      })

    return () => {
      isCurrent = false
    }
  }, [])

  return { modelInfo, isLoading, errorMessage }
}
