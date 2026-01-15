"use client";

import React from 'react';
import { useWindowStore } from "@/store/windowStore";

interface DesktopIconProps {
    id: string;
    title: string;
    iconSrc?: string;
    content: React.ReactNode;
    initialX?: number;
    initialY?: number;
    className?: string;
}

export default function DesktopIcon({ id, title, iconSrc, content, initialX = 0, initialY = 0, className = "" }: DesktopIconProps) {
    const handleDoubleClick = () => {
        // Use getState() to always get the current openWindow function
        const { openWindow } = useWindowStore.getState();
        openWindow(id, title, content, iconSrc);
    };

    return (
        <div
            className={`flex flex-col items-center gap-0.5 sm:gap-1 w-16 sm:w-20 md:w-24 cursor-pointer group p-1 sm:p-2 hover:bg-blue-800/20 active:bg-blue-800/40 rounded-sm border border-transparent hover:border-white/20 hover:border-dotted ${className}`}
            style={className.includes('relative') ? {} : { position: 'absolute', left: initialX, top: initialY }}
            onDoubleClick={handleDoubleClick}
            onTouchEnd={handleDoubleClick}
        >
            <div className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 relative">
                {iconSrc ? (
                    <img src={iconSrc} alt={title} className="w-full h-full object-contain pixelated drop-shadow-md" />
                ) : (
                    <div className="w-full h-full bg-retro-gray border-2 border-white border-b-black border-r-black flex items-center justify-center">
                        <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 bg-blue-900"></div>
                    </div>
                )}
            </div>
            <span className="text-white font-pixel text-shadow-sm text-center text-[10px] sm:text-xs md:text-sm bg-black/50 px-0.5 sm:px-1 rounded-sm group-hover:bg-blue-800 leading-tight max-w-full truncate">{title}</span>
        </div>
    );
}

