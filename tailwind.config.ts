import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                retro: {
                    bg: "#008080", // Windows 95 Teal
                    gray: "#c0c0c0", // Standard Gray
                    dark: "#808080", // Shadow
                    light: "#ffffff", // Highlight
                    blue: "#000080", // Title Bar Blue
                },
                primary: "#ff00ff", // Hot pink reference
            },
            fontFamily: {
                pixel: ["var(--font-vt323)", "monospace"],
                title: ["var(--font-press-start)", "cursive"],
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic":
                    "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
            },
        },
    },
    plugins: [],
};
export default config;
