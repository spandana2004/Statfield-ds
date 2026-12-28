import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let message = 'Something went wrong while loading this view.';
    try {
      const parsed = JSON.parse(error.message) as { error?: string; operationType?: string; path?: string };
      if (parsed && parsed.operationType) {
        message = `Unable to complete ${parsed.operationType} on ${parsed.path ?? 'database'}. Please check your connection or permissions and try again.`;
      }
    } catch {
      if (error.message) message = error.message;
    }
    return { hasError: true, message };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#f6f7f9] dark:bg-[#0b1120] px-6 text-[#111827] dark:text-[#f1f5f9]">
          <div className="max-w-md w-full bg-white dark:bg-[#111827] border border-[#e2e6ec] dark:border-[#1f2d42] rounded-xl p-8">
            <h1 className="font-display text-2xl font-semibold tracking-tight mb-3">
              Something interrupted your study session
            </h1>
            <p className="text-sm leading-relaxed text-[#4b5563] dark:text-[#94a3b8] mb-6">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 text-sm font-medium rounded-lg bg-[#0369a1] text-white hover:bg-[#075985] transition-colors whitespace-nowrap"
            >
              Reload Statfield
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
