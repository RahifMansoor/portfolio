import React from 'react';

const experiences = [
    {
        company: "AT&T",
        role: "Cybersecurity Analyst | CSO AI Innovation Team",
        date: "August 2025 – Present",
        location: "Dallas, TX",
        logo: "/assets/att_logo.png",
        bullets: [
            "Led development of AskCSO, an AI chatbot serving 1,000+ employees.",
            "Engineered agentic workflows using LangGraph/LangSmith for automated vulnerability remediation.",
            "Deployed Random Forest models for Dynamic Defense to block malicious traffic."
        ]
    },
    {
        company: "JPMorgan Chase & Co.",
        role: "Software Engineering Intern",
        date: "June 2025 – August 2025",
        location: "Plano, TX",
        logo: "/assets/project3_logo.jpg", // Placeholder if generic
        bullets: [
            "Architected threat intelligence dashboard using Python and AWS.",
            "Analyzed vulnerabilities against OWASP Top 10 Mobile standards.",
            "Identified 10% false positives in security findings, optimizing remediation focus."
        ]
    },
    {
        company: "Hewlett Packard Enterprise",
        role: "Data Science Intern",
        date: "May 2023 – August 2023",
        location: "Spring, TX",
        logo: "/assets/hpe_logo.jpg",
        bullets: [
            "Developed Text Classification Model using SQL/Python, speeding analysis by 40%.",
            "Configured HPE Supercomputer for 30% faster model training."
        ]
    }
];

export default function Experience() {
    return (
        <div className="font-mono h-full">
            <div className="bg-white p-1.5 sm:p-2 h-full overflow-y-auto">
                {experiences.map((exp, i) => (
                    <div key={i} className="mb-4 sm:mb-6 last:mb-0 border-b border-gray-300 pb-3 sm:pb-4">
                        <div className="flex items-center gap-2 sm:gap-3 mb-1.5 sm:mb-2">
                            {/* Fallback for logo if img fails or is missing, though we have check assets */}
                            <div className="w-8 h-8 sm:w-10 sm:h-10 border border-black p-0.5 sm:p-1 bg-gray-100 flex items-center justify-center shrink-0">
                                <img src={exp.logo} alt={exp.company} className="max-w-full max-h-full" onError={(e) => e.currentTarget.style.display = 'none'} />
                            </div>
                            <div className="min-w-0">
                                <h3 className="font-bold text-sm sm:text-lg leading-tight truncate">{exp.company}</h3>
                                <p className="text-[10px] sm:text-xs text-gray-500">{exp.location}</p>
                            </div>
                        </div>
                        <div className="bg-blue-50 p-1.5 sm:p-2 border-l-4 border-blue-800 mb-1.5 sm:mb-2">
                            <p className="font-bold text-xs sm:text-sm leading-tight">{exp.role}</p>
                            <p className="text-[10px] sm:text-xs italic">{exp.date}</p>
                        </div>
                        <ul className="list-disc pl-4 sm:pl-5 text-[11px] sm:text-sm space-y-0.5 sm:space-y-1">
                            {exp.bullets.map((b, idx) => (
                                <li key={idx}>{b}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
}

