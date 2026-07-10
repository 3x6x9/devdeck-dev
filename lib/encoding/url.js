function parseSearchParams(params) {
	const result = Object.create(null);

	for (const [key, value] of params) {
		if (key in result) {
			result[key] = [].concat(result[key], value);
		} else {
			result[key] = value;
		}
	}

	return result;
}

export function parseUrl(url) {
	const parsed = new URL(url);

	return {
		href: parsed.href,
		origin: parsed.origin,
		protocol: parsed.protocol,
		username: parsed.username,
		password: parsed.password,
		hostname: parsed.hostname,
		port: parsed.port,
		pathname: parsed.pathname,
		search: parsed.search,
		hash: parsed.hash,
		searchParams: parseSearchParams(parsed.searchParams),
	};
}