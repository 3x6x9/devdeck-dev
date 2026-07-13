const STRENGTH_LEVELS = [
	{
		label: "Very Weak",
		color: "text-red-500"
	},
	{
		label: "Weak",
		color: "text-orange-500"
	},
	{
		label: "Fair",
		color: "text-yellow-500"
	},
	{
		label: "Strong",
		color: "text-green-500"
	},
	{
		label: "Very Strong",
		color: "text-emerald-500"
	}
];

export function calculatePasswordStrength(password) {
	if (!password) {
		return {
			score: 0,
			label: "",
			color: ""
		};
	}

	const length = password.length;

	const baseScore =
		length <= 8 ? 0 :
			length <= 11 ? 1 :
				length <= 15 ? 2 :
					length <= 23 ? 3 :
						4;

	let score = baseScore;

	const variety = [
		/[a-z]/.test(password),
		/[A-Z]/.test(password),
		/[0-9]/.test(password),
		/[^a-zA-Z0-9]/.test(password)
	].filter(Boolean).length;

	// Variety bonus
	if (variety >= 3 && baseScore >= 1) {
		score += 1;
	}

	if (variety === 4 && baseScore >= 3) {
		score += 1;
	}

	score = Math.min(score, 4);

	return {
		score,
		...STRENGTH_LEVELS[score]
	};
}