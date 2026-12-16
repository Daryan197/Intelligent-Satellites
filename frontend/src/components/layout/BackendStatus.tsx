import { useEffect, useState } from 'react'
import { CircleCheck, CircleX, LoaderCircle } from 'lucide-react'
import { checkBackendHealth, getApiErrorMessage } from '../../services/api'

type ConnectionState = 'checking' | 'online' | 'offline'

type BackendStatusResult =
  | { state: 'online'; errorMessage: null }
  | { state: 'offline'; errorMessage: string }

async function loadBackendStatus(): Promise<BackendStatusResult> {
  try {
    const health = await checkBackendHealth()
    if (health.status !== 'healthy') {
      throw new Error('Backend reported an unhealthy status.')
    }
    return { state: 'online', errorMessage: null }
  } catch (error: unknown) {
    return { state: 'offline', errorMessage: getApiErrorMessage(error) }
  }
}

export default function BackendStatus() {
  const [state, setState] = useState<ConnectionState>('checking')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  async function refreshStatus() {
    setState('checking')
    setErrorMessage(null)
    const result = await loadBackendStatus()
    setState(result.state)
    setErrorMessage(result.errorMessage)
  }

  useEffect(() => {
    let isCurrent = true
    void loadBackendStatus().then((result) => {
      if (!isCurrent) return
      setState(result.state)
      setErrorMessage(result.errorMessage)
    })

    return () => {
      isCurrent = false
    }
  }, [])

  const statusLabel =
    state === 'checking'
      ? 'Checking backend'
      : state === 'online'
        ? 'Backend online'
        : 'Backend offline'
  const StatusIcon =
    state === 'checking'
      ? LoaderCircle
      : state === 'online'
        ? CircleCheck
        : CircleX
  const statusColor =
    state === 'checking'
      ? 'text-satellite-blue'
      : state === 'online'
        ? 'text-satellite-green'
        : 'text-satellite-orange'

  return (
    <button
      type="button"
      onClick={() => void refreshStatus()}
      disabled={state === 'checking'}
      aria-label={`${statusLabel}. Click to check again.`}
      aria-live="polite"
      title={errorMessage ?? 'Click to check the backend connection again.'}
      className={`hidden items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.025] px-3 py-1.5 transition hover:bg-white/[0.05] disabled:cursor-wait sm:inline-flex ${statusColor}`}
    >
      <StatusIcon
        size={13}
        className={state === 'checking' ? 'animate-spin' : ''}
      />
      <span className="text-[9px] font-semibold uppercase tracking-[0.14em]">
        {statusLabel}
      </span>
    </button>
  )
}
