'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';

interface TokenStatus {
  connected: boolean;
  hasRefreshToken?: boolean;
  isExpired?: boolean;
  createdAt?: string;
  expiryDate?: number;
}

export default function Home() {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<TokenStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    const success = searchParams.get('success');
    const error = searchParams.get('error');

    if (success) {
      setMessage({ type: 'success', text: 'Successfully connected to Google Ads!' });
      window.history.replaceState({}, '', '/');
    } else if (error) {
      setMessage({ type: 'error', text: `Error: ${error}` });
      window.history.replaceState({}, '', '/');
    }

    fetchStatus();
  }, [searchParams]);

  const fetchStatus = async () => {
    try {
      const response = await fetch('/api/auth/google-ads/status');
      const data = await response.json();
      setStatus(data);
    } catch (error) {
      console.error('Failed to fetch status:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleConnect = () => {
    window.location.href = '/api/auth/google-ads/start';
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Google Ads OAuth Dashboard</h1>
        
        {message && (
          <div style={{
            ...styles.message,
            backgroundColor: message.type === 'success' ? '#d4edda' : '#f8d7da',
            color: message.type === 'success' ? '#155724' : '#721c24',
            borderColor: message.type === 'success' ? '#c3e6cb' : '#f5c6cb',
          }}>
            {message.text}
          </div>
        )}

        {loading ? (
          <p style={styles.loading}>Loading connection status...</p>
        ) : (
          <div style={styles.statusSection}>
            <h2 style={styles.subtitle}>Connection Status</h2>
            
            {status?.connected ? (
              <div style={styles.connectedStatus}>
                <div style={styles.statusBadge}>✓ Connected</div>
                <div style={styles.statusDetails}>
                  <p>
                    <strong>Connected at:</strong>{' '}
                    {status.createdAt ? new Date(status.createdAt).toLocaleString() : 'N/A'}
                  </p>
                  {status.expiryDate && (
                    <p>
                      <strong>Token expires:</strong>{' '}
                      {new Date(status.expiryDate).toLocaleString()}
                    </p>
                  )}
                  {status.isExpired && (
                    <p style={styles.expiredWarning}>
                      ⚠️ Token has expired. Please reconnect.
                    </p>
                  )}
                  {status.hasRefreshToken && !status.isExpired && (
                    <p style={styles.refreshInfo}>
                      ✓ Refresh token available for automatic renewal
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <div style={styles.disconnectedStatus}>
                <div style={styles.statusBadge}>✗ Not Connected</div>
                <p style={styles.disconnectedText}>
                  Connect your Google Ads account to get started.
                </p>
              </div>
            )}
          </div>
        )}

        <button
          onClick={handleConnect}
          style={styles.button}
          disabled={loading}
        >
          {status?.connected ? 'Reconnect Google Ads' : 'Connect Google Ads'}
        </button>

        <div style={styles.infoSection}>
          <h3 style={styles.infoTitle}>About This Application</h3>
          <p style={styles.infoText}>
            This application demonstrates OAuth 2.0 integration with Google Ads API.
            Click the button above to authenticate and authorize access to your Google Ads account.
          </p>
          <div style={styles.endpoints}>
            <h4 style={styles.endpointsTitle}>Available Endpoints:</h4>
            <ul style={styles.endpointsList}>
              <li><code>/api/auth/google-ads/start</code> - Initiates OAuth flow</li>
              <li><code>/api/auth/google-ads/callback</code> - Handles OAuth callback</li>
              <li><code>/api/auth/google-ads/status</code> - Check connection status</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
    padding: '20px',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    padding: '40px',
    maxWidth: '600px',
    width: '100%',
  },
  title: {
    fontSize: '28px',
    fontWeight: 'bold',
    marginBottom: '24px',
    textAlign: 'center',
    color: '#333',
  },
  subtitle: {
    fontSize: '20px',
    fontWeight: '600',
    marginBottom: '16px',
    color: '#555',
  },
  message: {
    padding: '12px 16px',
    borderRadius: '4px',
    marginBottom: '20px',
    border: '1px solid',
  },
  loading: {
    textAlign: 'center',
    color: '#666',
    fontSize: '16px',
  },
  statusSection: {
    marginBottom: '24px',
  },
  connectedStatus: {
    border: '1px solid #d1f4d1',
    backgroundColor: '#f0fff0',
    borderRadius: '6px',
    padding: '16px',
  },
  disconnectedStatus: {
    border: '1px solid #ffe4e4',
    backgroundColor: '#fff5f5',
    borderRadius: '6px',
    padding: '16px',
  },
  statusBadge: {
    display: 'inline-block',
    fontWeight: 'bold',
    fontSize: '16px',
    marginBottom: '12px',
  },
  statusDetails: {
    fontSize: '14px',
    lineHeight: '1.6',
  },
  disconnectedText: {
    fontSize: '14px',
    color: '#666',
    margin: 0,
  },
  expiredWarning: {
    color: '#d97706',
    fontWeight: '500',
  },
  refreshInfo: {
    color: '#059669',
    fontSize: '13px',
  },
  button: {
    width: '100%',
    padding: '14px 24px',
    fontSize: '16px',
    fontWeight: '600',
    color: 'white',
    backgroundColor: '#4285f4',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
    marginBottom: '24px',
  },
  infoSection: {
    borderTop: '1px solid #e5e5e5',
    paddingTop: '24px',
  },
  infoTitle: {
    fontSize: '16px',
    fontWeight: '600',
    marginBottom: '12px',
    color: '#555',
  },
  infoText: {
    fontSize: '14px',
    lineHeight: '1.6',
    color: '#666',
    marginBottom: '16px',
  },
  endpoints: {
    backgroundColor: '#f9f9f9',
    padding: '16px',
    borderRadius: '4px',
  },
  endpointsTitle: {
    fontSize: '14px',
    fontWeight: '600',
    marginBottom: '8px',
    color: '#555',
  },
  endpointsList: {
    margin: 0,
    paddingLeft: '20px',
    fontSize: '13px',
    color: '#666',
  },
};
