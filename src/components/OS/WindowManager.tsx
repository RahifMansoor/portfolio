"use client";

import { useWindowStore } from "@/store/windowStore";
import Window from "./Window";
import { AnimatePresence } from "framer-motion";
import { useMemo } from "react";
import { useMobileDetect, useViewportSize } from "@/hooks/useMobileDetect";

// Generate random positions for windows, but keep them within visible bounds
function generateRandomPosition(index: number, windowId: string, isMobile: boolean, viewportWidth: number): { x: number; y: number } {
    if (isMobile) {
        // On mobile, center windows with small offset for stacking
        return {
            x: 10,
            y: 10 + (index * 5)
        };
    }

    // Use a seeded random based on window ID to keep positions consistent per session
    const seed = windowId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

    // Base random offset using the seed
    const randomX = ((seed * 7) % 200) + 20; // Range: 20-220px from left
    const randomY = ((seed * 13) % 150) + 20; // Range: 20-170px from top

    // Add small offset based on index to prevent exact overlap
    return {
        x: randomX + (index * 15),
        y: randomY + (index * 20)
    };
}

export default function WindowManager() {
    const windows = useWindowStore((state) => state.windows);
    const windowList = Object.values(windows);
    const isMobile = useMobileDetect();
    const { width: viewportWidth } = useViewportSize();

    // Memoize positions so they don't change on re-renders
    const windowPositions = useMemo(() => {
        const positions: Record<string, { x: number; y: number }> = {};
        windowList.forEach((win, index) => {
            positions[win.id] = generateRandomPosition(index, win.id, isMobile, viewportWidth);
        });
        return positions;
    }, [windowList.length, isMobile, viewportWidth]); // Recalculate when viewport changes

    return (
        <AnimatePresence>
            {windowList.map((win) => (
                !win.isMinimized && (
                    <Window
                        key={win.id}
                        id={win.id}
                        title={win.title}
                        initialPosition={windowPositions[win.id] || { x: 50, y: 50 }}
                        zIndex={win.zIndex}
                    >
                        {win.content}
                    </Window>
                )
            ))}
        </AnimatePresence>
    );
}
