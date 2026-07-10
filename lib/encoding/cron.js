const DAY_NAMES = {
	0: "Sunday",
	1: "Monday",
	2: "Tuesday",
	3: "Wednesday",
	4: "Thursday",
	5: "Friday",
	6: "Saturday",
	7: "Sunday"
};

function describeDayOfWeek(value) {
	if (value === "*") {
		return "Every day of the week";
	}

	if (value.includes("-")) {
		const [start, end] = value.split("-");

		return `${DAY_NAMES[start] ?? start} through ${DAY_NAMES[end] ?? end}`;
	}

	if (value.includes(",")) {
		return value
			.split(",")
			.map((day) => DAY_NAMES[day] ?? `Day ${day}`)
			.join(", ");
	}

	return DAY_NAMES[value] ?? `Day ${value}`;
}

function describeValue(value, type) {
	if (value === "*") {
		const defaults = {
			minute: "Every minute",
			hour: "Every hour",
			dayOfMonth: "Every day of the month",
			month: "Every month",
			dayOfWeek: "Every day of the week"
		};

		return defaults[type];
	}

	if (value.startsWith("*/")) {
		const interval = value.replace("*/", "");

		switch (type) {
			case "minute":
				return `Every ${interval} minutes`;

			case "hour":
				return `Every ${interval} hours`;

			default:
				return `Every ${interval} ${type}`;
		}
	}

	switch (type) {
		case "minute":
			return `At minute ${value}`;

		case "hour":
			return `At hour ${value}`;

		case "dayOfMonth":
			return `On day ${value} of the month`;

		case "month":
			return `In month ${value}`;

		case "dayOfWeek":
			return describeDayOfWeek(value);

		default:
			return value;
	}
}

function createDetails(fields) {
	return {
		minute: describeValue(fields.minute, "minute"),
		hour: describeValue(fields.hour, "hour"),
		dayOfMonth: describeValue(fields.dayOfMonth, "dayOfMonth"),
		month: describeValue(fields.month, "month"),
		dayOfWeek: describeValue(fields.dayOfWeek, "dayOfWeek")
	};
}

export function parseCron(expression) {
	const [
		minute,
		hour,
		dayOfMonth,
		month,
		dayOfWeek
	] = expression.split(/\s+/);

	const fields = {
		minute,
		hour,
		dayOfMonth,
		month,
		dayOfWeek
	};

	return {
		expression,

		fields: {
			...fields,


		},
		details: createDetails(fields)
	};
}