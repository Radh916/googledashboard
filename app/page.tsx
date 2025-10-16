'use client'

import { useEffect, useState } from 'react'
import styles from './page.module.css'

interface TokenStatus {
  connected: boolean
  isExpired?: boolean
  createdAt?: string
  updatedAt?: string
  message?: string
}

export default function Home() {
  const [tokenStatus, setTokenStatus] = useState<TokenStatus | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  useEffect(() => {
    checkTokenStatus()
    
    const params = new URLSearchParams(window.location.search)
    const errorParam = params.get('error')
    const successParam = params.get('success')

    if (errorParam) {
      setError(`OAuth error: ${errorParam}`)
      window.history.replaceState({}, '', '/')
    }

    if (successParam === 'true') {
      setSuccess('Successfully connected to Google Ads!')
      window.history.replaceState({}, '', '/')
      checkTokenStatus()
    }
  }, [])

  const checkTokenStatus = async () => {
    try {
      const response = await fetch('/api/auth/google-ads/status')
      const data = await response.json()
      setTokenStatus(data)
    } catch (err) {
      console.error('Failed to check token status:', err)
    }
  }

  const handleConnectGoogleAds = async () => {
    setLoading(true)
    setError(null)
    setSuccess(null)

    try {
      const response = await fetch('/api/auth/google-ads/start')
      const data = await response.json()

      if (!data.success || !data.url) {
        throw new Error(data.message || 'Failed to get authorization URL')
      }

      window.location.href = data.url
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred'
      setError(errorMessage)
      setLoading(false)
    }
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>Google Ads OAuth Integration</h1>
        
        {error && (
          <div className={styles.alert} data-type="error">
            {error}
          </div>
        )}

        {success && (
          <div className={styles.alert} data-type="success">
            {success}
          </div>
        )}

        <div className={styles.card}>
          <h2>Connection Status</h2>
          {tokenStatus ? (
            <div className={styles.status}>
              <p>
                <strong>Status:</strong>{' '}
                <span className={tokenStatus.connected ? styles.connected : styles.disconnected}>
                  {tokenStatus.connected ? '✓ Connected' : '✗ Not Connected'}
                </span>
              </p>
              {tokenStatus.connected && (
                <>
                  {tokenStatus.isExpired && (
                    <p className={styles.warning}>⚠️ Token is expired. Please reconnect.</p>
                  )}
                  <p><strong>Last Updated:</strong> {new Date(tokenStatus.updatedAt!).toLocaleString()}</p>
                  <p><strong>Created:</strong> {new Date(tokenStatus.createdAt!).toLocaleString()}</p>
                </>
              )}
              {!tokenStatus.connected && tokenStatus.message && (
                <p>{tokenStatus.message}</p>
              )}
            </div>
          ) : (
            <p>Loading status...</p>
          )}
        </div>

        <button
          onClick={handleConnectGoogleAds}
          disabled={loading}
          className={styles.button}
        >
          {loading ? 'Connecting...' : 'Connect Google Ads Account'}
        </button>

        <div className={styles.info}>
          <h3>OAuth Flow Steps:</h3>
          <ol>
            <li>Click &quot;Connect Google Ads Account&quot; button</li>
            <li>You&apos;ll be redirected to Google&apos;s OAuth consent screen</li>
            <li>Grant the necessary permissions</li>
            <li>You&apos;ll be redirected back with tokens saved securely</li>
          </ol>
        </div>
      </div>
    </main>
  )
}
