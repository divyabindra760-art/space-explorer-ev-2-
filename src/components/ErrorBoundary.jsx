import { Component } from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

/**
 * React Error Boundary Component
 * Catches unexpected runtime errors inside lazy-loaded routes or child components
 * and renders a recoverable cosmic fallback screen instead of crashing the entire tree.
 */
export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    if (this.props.onReset) {
      this.props.onReset();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="container section-padding">
          <div
            role="alert"
            className="glass-card"
            style={{
              maxWidth: '580px',
              margin: '2rem auto',
              padding: '2.5rem',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1rem',
              borderColor: 'rgba(239, 68, 68, 0.35)'
            }}
          >
            <AlertTriangle size={48} style={{ color: '#ef4444' }} />
            <span className="badge badge-live">SYSTEM ANOMALY DETECTED</span>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
              Module Telemetry Interrupted
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              {this.state.error?.message || 'An unexpected rendering error occurred in this cosmic module.'}
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center', marginTop: '0.5rem' }}>
              <button onClick={this.handleReset} className="btn btn-primary" style={{ fontSize: '0.9rem' }}>
                <RefreshCw size={16} />
                <span>Reload Module</span>
              </button>
              <a href="/" className="btn btn-secondary" style={{ fontSize: '0.9rem' }}>
                <Home size={16} />
                <span>Return Home</span>
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
