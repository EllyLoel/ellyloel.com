// @see {@link https://developers.cloudflare.com/pages/functions/api-reference/}
export const onRequest = async (context) => {
	try {
		const res = await fetch(
			`https://api.listenbrainz.org/1/user/${context.env.MUSICBRAINZ_USER}/listens?count=1`
		);
		const data = await res.json();

		return new Response(JSON.stringify(data), {
			status: 200,
		});
	} catch (error) {
		return new Response(error.toString(), {
			status: 500,
		});
	}
};
