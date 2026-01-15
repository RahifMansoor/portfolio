import React from 'react';

const projects = [
    {
        name: "Expresso",
        tech: "Next.js, AWS, TypeScript, NLP",
        desc: "AI-powered public speaking analysis app. Real-time CV for body language & NLP for speech analysis.",
        award: "1st Place - TAMU Capstone Showcase",
        logo: "/assets/project1_logo.png"
    },
    {
        name: "NFL Big Data Bowl",
        tech: "Python, R, Excel, Neural Networks",
        desc: "Analyzed NFL data to assess Pass Rusher Efficiency. Predicting rush success rate with 95% accuracy.",
        logo: "/assets/project2_logo.jpg"
    }
];

export default function Projects() {
    return (
        <div className="grid grid-cols-1 gap-3 sm:gap-4 font-mono p-0.5 sm:p-1">
            {projects.map((p, i) => (
                <div key={i} className="bg-gray-100 border-2 border-retro-gray shadow-md p-1.5 sm:p-2 flex flex-col gap-1.5 sm:gap-2">
                    <div className="h-24 sm:h-28 md:h-32 bg-gray-300 flex items-center justify-center overflow-hidden border border-gray-400">
                        <img src={p.logo} alt={p.name} className="w-full h-full object-cover" />
                    </div>
                    <h3 className="font-bold text-sm sm:text-lg border-b border-black">{p.name}</h3>
                    <p className="text-[10px] sm:text-xs text-blue-800 font-bold">{p.tech}</p>
                    <p className="text-xs sm:text-sm flex-1">{p.desc}</p>
                    {p.award && <p className="text-[10px] sm:text-xs text-red-600 font-bold mt-0.5 sm:mt-1">🏆 {p.award}</p>}
                    <button className="bg-retro-gray border-2 border-white border-b-black border-r-black px-1.5 sm:px-2 py-0.5 sm:py-1 text-xs sm:text-sm active:border-t-black active:border-l-black active:border-b-white active:border-r-white">
                        View Details
                    </button>
                </div>
            ))}
        </div>
    );
}

