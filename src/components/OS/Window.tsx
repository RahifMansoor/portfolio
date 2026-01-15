"use client";

import React from "react";
import { useWindowStore } from "@/store/windowStore";
import { X, Minus, Square } from "lucide-react";
import { motion, useDragControls } from "framer-motion";
import { useMobileDetect } from "@/hooks/useMobileDetect";

interface WindowProps {
    id: string;
    title: string;
    children: React.ReactNode;
    initialPosition?: { x: number; y: number };
    zIndex: number;
}

export default function Window({ id, title, children, initialPosition = { x: 50, y: 50 }, zIndex }: WindowProps) {
    const windows = useWindowStore((state) => state.windows);
    const isMaximized = windows[id]?.isMaximized ?? false;
    const controls = useDragControls();
    const isMobile = useMobileDetect();

    const handleClose = (e: React.MouseEvent | React.TouchEvent) => {
        e.stopPropagation();
        useWindowStore.getState().closeWindow(id);
    };

    const handleMinimize = (e: React.MouseEvent | React.TouchEvent) => {
        e.stopPropagation();
        useWindowStore.getState().minimizeWindow(id);
    };

    const handleMaximize = (e: React.MouseEvent | React.TouchEvent) => {
        e.stopPropagation();
        useWindowStore.getState().toggleMaximize(id);
    };

    const handleFocus = () => {
        useWindowStore.getState().focusWindow(id);
    };

    // On mobile: full width, auto height with max height constraint
    // On desktop maximized: full screen
    // On desktop normal: fixed size with position
    const getWindowStyle = () => {
        if (isMaximized) {
            return {
                zIndex,
                top: 0,
                left: 0,
                width: "100vw",
                height: "calc(100vh - 36px)" // Account for taskbar
            };
        }
        if (isMobile) {
            return {
                zIndex,
                top: 0,
                left: 0,
                width: "100vw",
                height: "calc(100vh - 36px)", // Full height minus taskbar on mobile
            };
        }
        return {
            zIndex,
            top: initialPosition.y,
            left: initialPosition.x
        };
    };

    // Disable drag on mobile or when maximized
    const canDrag = !isMaximized && !isMobile;

    return (
        <motion.div
            drag={canDrag}
            dragControls={controls}
            dragMomentum={false}
            dragListener={false}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className={`absolute flex flex-col bg-retro-gray border-2 border-white border-r-black border-b-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)] ${(isMaximized || isMobile)
                    ? ''
                    : 'w-[calc(100vw-20px)] h-[60vh] md:w-[700px] md:h-[500px] lg:w-[800px] lg:h-[550px]'
                }`}
            style={getWindowStyle()}
            onMouseDown={handleFocus}
            onTouchStart={handleFocus}
        >
            {/* Title Bar */}
            <div
                className="h-7 sm:h-8 md:h-10 bg-retro-blue px-1.5 sm:px-2 flex items-center justify-between cursor-move select-none group shrink-0"
                onPointerDown={(e) => canDrag && controls.start(e)}
            >
                <div className="flex items-center gap-1 sm:gap-2 overflow-hidden">
                    <span className="text-white font-bold font-pixel tracking-wider text-[11px] sm:text-sm md:text-lg truncate">{title}</span>
                </div>
                <div className="flex gap-0.5 shrink-0">
                    <button
                        onClick={handleMinimize}
                        onTouchEnd={(e) => { e.preventDefault(); handleMinimize(e); }}
                        className="w-5 h-5 md:w-6 md:h-6 bg-retro-gray flex items-center justify-center border border-white border-r-black border-b-black active:border-t-black active:border-l-black active:bg-gray-400"
                    >
                        <Minus size={12} className="text-black" />
                    </button>
                    <button
                        onClick={handleMaximize}
                        onTouchEnd={(e) => { e.preventDefault(); handleMaximize(e); }}
                        className="w-5 h-5 md:w-6 md:h-6 bg-retro-gray flex items-center justify-center border border-white border-r-black border-b-black active:border-t-black active:border-l-black active:bg-gray-400"
                    >
                        <Square size={10} className="text-black" />
                    </button>
                    <button
                        onClick={handleClose}
                        onTouchEnd={(e) => { e.preventDefault(); handleClose(e); }}
                        className="w-5 h-5 md:w-6 md:h-6 bg-retro-gray flex items-center justify-center border border-white border-r-black border-b-black active:border-t-black active:border-l-black active:bg-gray-400 ml-0.5"
                    >
                        <X size={12} className="text-black" />
                    </button>
                </div>
            </div>

            {/* Content Area - Reduced padding on mobile */}
            <div className="flex-1 p-0.5 sm:p-1 flex flex-col overflow-hidden min-h-0">
                {/* Menu Bar - Hidden on mobile for space */}
                <div className="hidden md:flex gap-4 md:gap-6 px-2 md:px-3 py-1 md:py-2 text-sm md:text-lg font-pixel border-b border-gray-400/50 mb-1 md:mb-2 select-none shrink-0">
                    <span className="cursor-pointer hover:bg-blue-800 hover:text-white px-1"><u>F</u>ile</span>
                    <span className="cursor-pointer hover:bg-blue-800 hover:text-white px-1"><u>E</u>dit</span>
                    <span className="cursor-pointer hover:bg-blue-800 hover:text-white px-1"><u>V</u>iew</span>
                    <span className="cursor-pointer hover:bg-blue-800 hover:text-white px-1"><u>H</u>elp</span>
                </div>
                <div className="flex-1 bg-white border-2 border-black border-r-white border-b-white p-1.5 sm:p-2 md:p-4 text-black font-pixel overflow-auto text-xs sm:text-sm min-h-0">
                    {children}
                </div>
            </div>
        </motion.div>
    );
}


