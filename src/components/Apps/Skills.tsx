import React from 'react';

export default function Skills() {
    const skills = {
        Languages: ["Python", "TypeScript", "JavaScript", "SQL", "C++", "Java", "C", "C#", "R"],
        Frameworks: ["React", "Next.js", "Node.js", "Flask"],
        Tools: ["Linux", "Git", "Docker", "Databricks", "PowerBI", "Azure", "GCP"],
        Libraries: ["NumPy", "Pandas", "PyTorch", "TensorFlow", "OpenCV"]
    };

    return (
        <div className="font-mono p-1 sm:p-2">
            <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-500 bg-white text-[11px] sm:text-sm">
                    <thead>
                        <tr className="bg-blue-100">
                            <th className="border border-gray-400 p-0.5 sm:p-1 text-left whitespace-nowrap">Category</th>
                            <th className="border border-gray-400 p-0.5 sm:p-1 text-left">Skills</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Object.entries(skills).map(([cat, items]) => (
                            <tr key={cat}>
                                <td className="border border-gray-400 p-0.5 sm:p-1 font-bold whitespace-nowrap">{cat}</td>
                                <td className="border border-gray-400 p-0.5 sm:p-1">{items.join(", ")}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="mt-3 sm:mt-4 p-1.5 sm:p-2 border border-gray-400 bg-yellow-50">
                <p className="font-bold text-[10px] sm:text-xs mb-0.5 sm:mb-1">Certifications:</p>
                <ul className="list-disc pl-3 sm:pl-4 text-[10px] sm:text-xs space-y-0.5">
                    <li>CompTIA Network+</li>
                    <li>Azure Fundamentals</li>
                    <li>AWS Cloud Practitioner (2025)</li>
                </ul>
            </div>
        </div>
    );
}

