import { Component, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  error: Error | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-cream px-4">
          <div className="max-w-md rounded-3xl border border-terracotta/30 bg-white p-8 text-center shadow-card">
            <p className="font-display text-2xl font-semibold text-terracotta">
              Something went wrong
            </p>
            <p className="mt-3 text-sm leading-relaxed text-espresso-soft">
              The page ran into an unexpected problem. Please refresh to try again.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 rounded-full bg-terracotta px-6 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-terracotta-dark"
            >
              Refresh page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
