
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        // Update state so the next render will show the fallback UI.
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        // You can also log the error to an error reporting service
        console.error("ErrorBoundary caught an error:", error, errorInfo);
        this.setState({ error: error, errorInfo: errorInfo });
    }

    render() {
        if (this.state.hasError) {
            // You can render any custom fallback UI
            return (
                <div style={{
                    height: '100vh',
                    width: '100vw',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#0a0a0a',
                    color: '#d4af37', // Gold color
                    padding: '2rem',
                    textAlign: 'center'
                }}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', fontFamily: 'serif' }}>Something went wrong.</h1>
                        <p style={{ fontSize: '1.2rem', color: '#ccc', marginBottom: '2rem', maxWidth: '600px' }}>
                            We're sorry, but an unexpected error has occurred. Our team has been notified.
                        </p>
                        {/* Optional: Show error details in development */}
                        {process.env.NODE_ENV === 'development' && this.state.error && (
                            <div style={{
                                textAlign: 'left',
                                background: 'rgba(255,255,255,0.05)',
                                padding: '1rem',
                                borderRadius: '5px',
                                overflow: 'auto',
                                maxWidth: '800px',
                                marginBottom: '2rem',
                                color: '#ff6b6b'
                            }}>
                                <p><strong>Error:</strong> {this.state.error.toString()}</p>
                                <p style={{ whiteSpace: 'pre-wrap', fontSize: '0.8rem', color: '#aaa' }}>{this.state.errorInfo?.componentStack}</p>
                            </div>
                        )}

                        <button
                            onClick={() => window.location.href = '/'}
                            style={{
                                padding: '1rem 2rem',
                                fontSize: '1rem',
                                backgroundColor: '#d4af37',
                                color: 'black',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontWeight: 'bold',
                                textTransform: 'uppercase',
                                letterSpacing: '1px'
                            }}
                        >
                            Return Home
                        </button>
                    </motion.div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
