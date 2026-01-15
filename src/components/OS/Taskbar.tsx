"use client";

import { useWindowStore } from "@/store/windowStore";
import { useState, useEffect } from "react";
import { useMobileDetect } from "@/hooks/useMobileDetect";

export default function Taskbar() {
    const { windows, activeWindowId, restoreWindow, minimizeWindow } = useWindowStore((state) => state);
    const [time, setTime] = useState("");
    const isMobile = useMobileDetect();

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="absolute bottom-0 left-0 right-0 h-9 sm:h-10 bg-retro-gray border-t-2 border-white flex items-center px-1 z-50 shadow-md">
            {/* Start Button */}
            <button className="flex items-center gap-1 sm:gap-2 px-1.5 sm:px-2 py-0.5 sm:py-1 bg-retro-gray border-2 border-white border-b-black border-r-black active:border-t-black active:border-l-black active:border-r-white active:border-b-white focus:outline-none mr-1 sm:mr-2">
                <div className="w-3 h-3 sm:w-4 sm:h-4 bg-black transform rotate-45 translate-y-[1px]"></div> {/* Windows Logo Placeholder */}
                <span className="font-bold font-pixel text-xs sm:text-sm">Start</span>
            </button>

            <div className="w-[1px] h-5 sm:h-6 bg-gray-400 mx-0.5 sm:mx-1 border-r border-white"></div>

            {/* Basic Quick Launch Placeholders - Hidden on mobile */}
            <div className="hidden sm:flex gap-1 mx-2">
                <div className="w-6 h-6 border border-transparent hover:border-black/20 p-[2px] cursor-pointer">
                    {/* IE Icon placeholder */}
                    <div className="w-full h-full bg-blue-400 rounded-full text-white text-[10px] flex items-center justify-center font-serif italic">e</div>
                </div>
            </div>

            {!isMobile && <div className="w-[1px] h-5 sm:h-6 bg-gray-400 mx-0.5 sm:mx-1 border-r border-white"></div>}

            {/* Active Windows */}
            <div className="flex-1 flex gap-0.5 sm:gap-1 overflow-x-auto px-0.5 sm:px-1 scrollbar-hide">
                {Object.values(windows).map((win) => (
                    <button
                        key={win.id}
                        onClick={() => {
                            if (win.isMinimized || activeWindowId !== win.id) {
                                restoreWindow(win.id);
                            } else {
                                minimizeWindow(win.id);
                            }
                        }}
                        className={`
                            flex items-center gap-1 sm:gap-2 px-1.5 sm:px-2 py-0.5 sm:py-1 
                            ${isMobile ? 'min-w-[60px] max-w-[80px]' : 'min-w-[100px] max-w-[160px]'} 
                            truncate border-2 text-[10px] sm:text-xs font-pixel select-none
                            ${activeWindowId === win.id && !win.isMinimized
                                ? "bg-white/50 border-black border-b-white border-r-white shadow-inner" // Depressed state
                                : "bg-retro-gray border-white border-b-black border-r-black" // Raised state
                            }
                        `}
                    >
                        {/* Icon */}
                        {win.icon
                            ? <img src={win.icon} className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" alt="" />
                            : <div className="w-3 h-3 sm:w-4 sm:h-4 bg-blue-500 shrink-0"></div>
                        }
                        <span className="truncate">{isMobile ? win.title.split(' ')[0] : win.title}</span>
                    </button>
                ))}
            </div>

            {/* System Tray */}
            <div className="flex items-center px-1.5 sm:px-3 py-0.5 sm:py-1 border-2 border-gray-400 border-b-white border-r-white shadow-inner bg-retro-gray">
                <span className="font-pixel text-[10px] sm:text-xs">{time}</span>
            </div>
        </div>
    );
}

