"use client";

import { useEffect, useRef, useState } from "react";

export default function useTool() {
	const [input, setInput] = useState("");
	const [output, setOutput] = useState("");
	const [error, setError] = useState("");
	const [copied, setCopied] = useState(false);

	const copyTimeout = useRef(null);

	const resetStatus = () => {
		setError("");
		setCopied(false);
	}

	const resetFeedback = () => {
		resetStatus();
		setOutput("");
	};

	const handleClear = () => {
		if (copyTimeout.current) {
			clearTimeout(copyTimeout.current);
			copyTimeout.current = null;
		}

		setInput("");
		resetFeedback();
	};

	const handleCopy = async () => {
		if (!output) return;

		try {
			await navigator.clipboard.writeText(output);
			setError("");
			setCopied(true);

			if (copyTimeout.current) {
				clearTimeout(copyTimeout.current);
			}

			copyTimeout.current = setTimeout(() => {
				setCopied(false);
				copyTimeout.current = null;
			}, 2000);

		} catch (err) {
			console.error(err);
			setCopied(false);
			setError("Failed to copy output.");
		}
	};

	const handleKeyDown = (onSubmit) => (e) => {
		if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
			e.preventDefault();
			onSubmit();
		}

		if (e.key === "Escape") {
			handleClear();
		}
	};

	useEffect(() => {
		return () => {
			if (copyTimeout.current) {
				clearTimeout(copyTimeout.current);
			}
		};
	}, []);

	return {
		input,
		setInput,

		output,
		setOutput,

		error,
		setError,

		copied,
		setCopied,

		resetStatus,
		resetFeedback,

		handleClear,
		handleCopy,
		handleKeyDown
	};
}