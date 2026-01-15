"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { useWindowStore } from "@/store/windowStore";
import WindowManager from "@/components/OS/WindowManager";
import Taskbar from "@/components/OS/Taskbar";
import DesktopIcon from "@/components/OS/DesktopIcon";
import Bio from "@/components/Apps/Bio";
import Experience from "@/components/Apps/Experience";
import Projects from "@/components/Apps/Projects";
import Skills from "@/components/Apps/Skills";

const Scene = dynamic(() => import("@/components/Scene"), { ssr: false });

export default function Home() {
    useEffect(() => {
        const { openWindow } = useWindowStore.getState();

        // Open windows in REVERSE order so About Me ends up on top (highest z-index)
        // Skills first (back), then Projects, Experience, and finally Bio (front)
        const timer1 = setTimeout(() => openWindow("skills", "Skills.exe", <Skills />), 100);
        const timer2 = setTimeout(() => openWindow("projects", "Projects", <Projects />, "/assets/project1_logo.png"), 250);
        const timer3 = setTimeout(() => openWindow("experience", "My Work", <Experience />, "/assets/att_logo.png"), 400);
        const timer4 = setTimeout(() => openWindow("bio", "About Me", <Bio />, "/assets/rahif.jpg"), 550);

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
            clearTimeout(timer3);
            clearTimeout(timer4);
        }
    }, []);

    return (
        <main className="relative h-screen w-screen overflow-hidden cursor-default select-none">
            {/* 3D Background */}
            <Scene />

            {/* CRT Scanline Overlay Effect */}
            <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] z-[60] bg-[length:100%_2px,3px_100%] opacity-20"></div>

            {/* Desktop Interface */}
            <div className="absolute inset-0 z-40">

                {/* Desktop Icons - Grid Layout - Constrained width on mobile to avoid overlap */}
                <div className="absolute left-0 top-0 w-[70%] sm:w-auto grid grid-cols-2 sm:grid-cols-3 gap-1 sm:gap-2 md:gap-4 p-2 sm:p-3 md:p-4 md:flex md:flex-col md:gap-6 md:p-6 md:items-start content-start pointer-events-none">
                    <div className="contents [&>*]:pointer-events-auto">
                        <DesktopIcon
                            id="bio"
                            title="About Me"
                            iconSrc="/assets/rahif.jpg"
                            content={<Bio />}
                            className="relative"
                        />

                        <DesktopIcon
                            id="experience"
                            title="My Work"
                            iconSrc="/assets/att_logo.png"
                            content={<Experience />}
                            className="relative"
                        />

                        <DesktopIcon
                            id="projects"
                            title="Projects"
                            iconSrc="/assets/project1_logo.png"
                            content={<Projects />}
                            className="relative"
                        />

                        <DesktopIcon
                            id="skills"
                            title="Skills.exe"
                            content={<Skills />}
                            className="relative"
                        />
                    </div>
                </div>

                {/* External Links - Positioned in top right, stacked vertically */}
                <div className="absolute right-1 sm:right-4 top-1 sm:top-4 flex flex-col gap-1 sm:gap-3 z-10">
                    <a href="https://github.com/rahifmansoor" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center group w-12 sm:w-20 md:w-24">
                        <img src="/assets/github.png" alt="GitHub" className="w-7 h-7 sm:w-10 sm:h-10 md:w-12 md:h-12 mb-0.5 drop-shadow-md pixelated" />
                        <span className="text-white font-pixel text-shadow-sm text-[9px] sm:text-xs md:text-sm bg-black/50 px-0.5 rounded-sm group-hover:bg-blue-800">GitHub</span>
                    </a>
                    <a href="https://linkedin.com/in/rahifmansoor" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center group w-12 sm:w-20 md:w-24">
                        <img src="/assets/linkedin.png" alt="LinkedIn" className="w-7 h-7 sm:w-10 sm:h-10 md:w-12 md:h-12 mb-0.5 drop-shadow-md pixelated" />
                        <span className="text-white font-pixel text-shadow-sm text-[9px] sm:text-xs md:text-sm bg-black/50 px-0.5 rounded-sm group-hover:bg-blue-800">LinkedIn</span>
                    </a>
                    <a href="/assets/Rahif_Mansoor_Resume.pdf" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center group w-12 sm:w-20 md:w-24">
                        <div className="w-7 h-7 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white flex items-center justify-center border border-gray-500 shadow-md">
                            <span className="text-red-600 font-bold text-[7px] sm:text-[10px] md:text-xs">PDF</span>
                        </div>
                        <span className="text-white font-pixel text-shadow-sm text-[9px] sm:text-xs md:text-sm bg-black/50 px-0.5 rounded-sm group-hover:bg-blue-800">Resume</span>
                    </a>
                </div>

                {/* Window Manager Layer */}
                <WindowManager />

                {/* Taskbar */}
                <Taskbar />

            </div>
        </main>
    );
}

