import React from 'react';

export default function Bio() {
    return (
        <div className="flex flex-col gap-3 sm:gap-4 font-mono text-xs sm:text-sm">
            {/* Mobile: Stack vertically, Desktop: Side by side */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center sm:items-start">
                <img
                    src="/assets/rahif.jpg"
                    alt="Rahif Mansoor"
                    className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 object-cover border-2 border-gray-600 shadow-lg shrink-0"
                />
                <div className="text-center sm:text-left">
                    <h2 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2 font-pixel">Rahif Mansoor</h2>
                    <p className="mb-1 sm:mb-2"><strong>Role:</strong> Cybersecurity Analyst & Full Stack Developer</p>
                    <p className="mb-1 sm:mb-2"><strong>Location:</strong> Plano, TX</p>
                    <p className="mb-1 sm:mb-2"><strong>Education:</strong> Texas A&M University (B.S. Computer Science)</p>
                    <div className="flex gap-2 mt-2 justify-center sm:justify-start flex-wrap">
                        <a href="https://linkedin.com/in/rahifmansoor" target="_blank" className="text-blue-800 underline">LinkedIn</a>
                        <a href="https://github.com/rahifmansoor" target="_blank" className="text-blue-800 underline">GitHub</a>
                        <a href="/assets/Rahif_Mansoor_Resume.pdf" target="_blank" className="text-blue-800 underline">Resume (PDF)</a>
                    </div>
                </div>
            </div>

            <fieldset className="border border-gray-400 p-2 relative mt-2 sm:mt-4">
                <legend className="px-1 text-gray-600 text-xs">Bio.txt</legend>
                <p className="text-justify leading-relaxed text-xs sm:text-sm">
                    I am a Computer Science graduate from Texas A&M University with a minor in Cybersecurity and Statistics.
                    Currently working at AT&T as a Cybersecurity Analyst in the AI Innovation Team.
                    My passion lies in building secure, intelligent systems and retro-style web interfaces!
                </p>
            </fieldset>
        </div>
    );
}

