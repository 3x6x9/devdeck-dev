import { INPUT_LIMITS } from "@/lib/constants";

const FIELD_RANGES = {
	minute: {
		min: 0,
		max: 59
	},

	hour: {
		min: 0,
		max: 23
	},

	dayOfMonth: {
		min: 1,
		max: 31
	},

	month: {
		min: 1,
		max: 12
	},

	dayOfWeek: {
		min: 0,
		max: 7
	}
};

function validateField(value, range) {
	if (value === "*") {
		return true;
	}

	const parts = value.split(",");

	return parts.every((part) => {
		if (part.includes("/")) {
			const [base, step] = part.split("/");
			const stepNumber = Number(step);

			if (!Number.isInteger(stepNumber) || stepNumber < 1) {
				return false;
			}

			if (base === "*") {
				return stepNumber <= range.max;
			}

			if (base.includes("-")) {
				const [start, end] = base.split("-");
				return (
					isValidNumber(start, range) &&
					isValidNumber(end, range) &&
					Number(start) <= Number(end)
				);
			}

			return isValidNumber(base, range);
		}

		if (part.includes("-")) {
			const rangeParts = part.split("-");

			if (rangeParts.length !== 2) {
				return false;
			}

			const [start, end] = rangeParts;

			return (
				isValidNumber(start, range) &&
				isValidNumber(end, range) &&
				Number(start) <= Number(end)
			);
		}

		if (part.startsWith("*/")) {
			const step = part.replace("*/", "");
			const stepNumber = Number(step);

			return (
				Number.isInteger(stepNumber) &&
				stepNumber >= 1 &&
				stepNumber <= range.max
			);
		}

		return isValidNumber(part, range);
	});
}

function isValidNumber(value, range) {
	const number = Number(value);

	return (
		Number.isInteger(number) &&
		number >= range.min &&
		number <= range.max
	);
}

export function validateCron(input) {
	const value = input.trim();

	if (!value) {
		return {
			valid: false,
			error: "Please enter a cron expression."
		};
	}

	const fields = value.split(/\s+/);

	if (fields.length !== INPUT_LIMITS.CRON_FIELD_COUNT) {
		return {
			valid: false,
			error: "Cron expression must contain 5 fields."
		};
	}

	const [
		minute,
		hour,
		dayOfMonth,
		month,
		dayOfWeek
	] = fields;

	const cronFields = [
		{
			value: minute,
			name: "minute",
			range: FIELD_RANGES.minute
		},
		{
			value: hour,
			name: "hour",
			range: FIELD_RANGES.hour
		},
		{
			value: dayOfMonth,
			name: "day of month",
			range: FIELD_RANGES.dayOfMonth
		},
		{
			value: month,
			name: "month",
			range: FIELD_RANGES.month
		},
		{
			value: dayOfWeek,
			name: "day of week",
			range: FIELD_RANGES.dayOfWeek
		}
	];

	for (const field of cronFields) {
		if (!validateField(field.value, field.range)) {
			return {
				valid: false,
				error: `Invalid ${field.name} value: ${field.value}`
			};
		}
	}

	return {
		valid: true,
		value
	};
}