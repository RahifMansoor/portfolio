"use client";

import { useState, useEffect } from 'react';

/**
 * Custom hook to detect mobile viewport
 * Returns true for screens < 768px (Tailwind's md breakpoint)
 */
export function useMobileDetect(): boolean {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        // Check initial value
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };

        // Set initial value
        checkMobile();

        // Listen for resize events
        window.addEventListener('resize', checkMobile);

        return () => {
            window.removeEventListener('resize', checkMobile);
        };
    }, []);

    return isMobile;
}

/**
 * Get viewport dimensions safely (SSR-safe)
 */
export function useViewportSize(): { width: number; height: number } {
    const [size, setSize] = useState({ width: 0, height: 0 });

    useEffect(() => {
        const updateSize = () => {
            setSize({
                width: window.innerWidth,
                height: window.innerHeight
            });
        };

        updateSize();
        window.addEventListener('resize', updateSize);

        return () => window.removeEventListener('resize', updateSize);
    }, []);

    return size;
}
