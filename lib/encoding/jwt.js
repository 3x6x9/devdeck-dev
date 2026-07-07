export function decodeJwt(data) {
	return {
		header: data.header,
		payload: data.payload,
		signature: data.signature
	};
}
