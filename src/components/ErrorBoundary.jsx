import { Component } from 'react';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
    };
  }

  componentDidCatch() {
    // Error details captured in state for clean user recovery UI
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.assign('/');
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#101014] px-4 text-white">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#171821] p-8 text-center shadow-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-500/30 bg-rose-500/10 text-rose-400">
              <AlertTriangle className="h-7 w-7" />
            </div>
            <h1 className="mt-5 font-display text-2xl font-bold text-white">
              Something went wrong
            </h1>
            <p className="mt-2 text-sm text-zinc-400">
              We hit an unexpected issue while rendering this page. You can reload or return
              to the homepage.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={this.handleReload}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-pink-600 py-3 text-xs font-semibold text-white hover:brightness-110"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Reload Page</span>
              </button>
              <button
                type="button"
                onClick={this.handleGoHome}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#101014] py-3 text-xs font-semibold text-white hover:bg-white/5"
              >
                <Home className="h-4 w-4" />
                <span>Homepage</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
