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

const MONTH_NAMES = {
	1: "January",
	2: "February",
	3: "March",
	4: "April",
	5: "May",
	6: "June",
	7: "July",
	8: "August",
	9: "September",
	10: "October",
	11: "November",
	12: "December"
};

function describeRange(value, mapper) {
	const [start, end] = value.split("-");

	return `${mapper(start)} through ${mapper(end)}`;
}

function describeList(value, mapper) {
	return value
		.split(",")
		.map(mapper)
		.join(", ");
}

function describeDayOfWeek(value) {
	if (value.includes(",")) {
		return value
			.split(",")
			.map((part) => describeDayOfWeek(part))
			.join(", ");
	}

	if (value.includes("-")) {
		return describeRange(
			value,
			(day) => DAY_NAMES[day] ?? day
		);
	}

	return DAY_NAMES[value] ?? `Day ${value}`;
}

function describeMonth(value) {
	if (value.includes("-")) {
		return describeRange(
			value,
			(month) => MONTH_NAMES[month] ?? month
		);
	}

	if (value.includes(",")) {
		return describeList(
			value,
			(month) => MONTH_NAMES[month] ?? `Month ${month}`
		);
	}

	return MONTH_NAMES[value] ?? `Month ${value}`;
}

function describeDayOfMonth(value) {
	if (value.includes("-")) {
		return describeRange(
			value,
			(day) => day
		);
	}

	if (value.includes(",")) {
		return describeList(
			value,
			(day) => day
		);
	}

	return value;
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

			case "dayOfMonth":
				return `Every ${interval} days of the month`;

			case "month":
				return `Every ${interval} months`;

			case "dayOfWeek":
				return `Every ${interval} days of the week`;

			default:
				return value;
		}
	}

	switch (type) {
		case "minute":
			return `At minute ${value}`;

		case "hour":
			return `At hour ${value}`;

		case "dayOfMonth":
			return `On days ${describeDayOfMonth(value)} of the month`;

		case "month":
			return `In ${describeMonth(value)}`;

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
			...fields
		},

		details: createDetails(fields)
	};
}