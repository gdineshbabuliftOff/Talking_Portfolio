"use client";

import { Component, type ReactNode } from "react";

/** Shows `fallback` if a child (e.g. a WebGL scene) throws, instead of breaking the page. */
export class ErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.warn("[portfolio] 3D scene disabled:", error instanceof Error ? error.message : error);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
