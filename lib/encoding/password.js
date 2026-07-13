const CHARSETS = {
	lowercase: "abcdefghijklmnopqrstuvwxyz",
	uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
	numbers: "0123456789",
	symbols: "!@#$%^&*()-_=+[]{};:,.<>?",
};

function getRandomInt(max) {
	if (max <= 0) {
		throw new Error("Max must be greater than 0.");
	}

	const limit = Math.floor(0x100000000 / max) * max;
	const random = new Uint32Array(1);

	while (true) {
		crypto.getRandomValues(random);

		if (random[0] < limit) {
			return random[0] % max;
		}
	}
}

function getRandomChar(characters) {
	return characters[getRandomInt(characters.length)];
}

function shuffle(array) {
	for (let i = array.length - 1; i > 0; i--) {
		const j = getRandomInt(i + 1);
		[array[i], array[j]] = [array[j], array[i]];
	}

	return array;
}

export function generatePassword({
									 length = 16,
									 lowercase = true,
									 uppercase = true,
									 numbers = true,
									 symbols = true,
								 }) {
	const selectedCharsets = [];

	if (lowercase) selectedCharsets.push(CHARSETS.lowercase);
	if (uppercase) selectedCharsets.push(CHARSETS.uppercase);
	if (numbers) selectedCharsets.push(CHARSETS.numbers);
	if (symbols) selectedCharsets.push(CHARSETS.symbols);

	if (selectedCharsets.length === 0) {
		throw new Error("Select at least one character type.");
	}

	if (length < selectedCharsets.length) {
		throw new Error(
			`Password length must be at least ${selectedCharsets.length}.`
		);
	}

	const password = [];

	// Guarantee at least one character from each selected charset
	for (const charset of selectedCharsets) {
		password.push(getRandomChar(charset));
	}

	// Build the combined pool
	const pool = selectedCharsets.join("");

	// Fill the remaining characters
	while (password.length < length) {
		password.push(getRandomChar(pool));
	}

	// Shuffle so guaranteed characters aren't always first
	shuffle(password);

	return password.join("");
}