"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
	const { setTheme, theme } = useTheme();
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	if (!mounted) return null;

	return (
		<button
			onClick={() =>
				setTheme(theme === "dark" ? "light" : "dark")
			}
			className="
        fixed top-4 right-4 z-50
        rounded-lg border border-zinc-700
        bg-zinc-900 px-3 py-2 text-xs
        text-zinc-200 hover:bg-zinc-800
        transition
      "
		>
			{theme === "dark" ? "Light" : "Dark"}
		</button>
	);
}