(async () => {
	const res = await fetch(`/api/listenbrainz`);
	const data = await res.json();

	const song = data.payload.listens[0].track_metadata.track_name;
	const artist = data.payload.listens[0].track_metadata.artist_name;
	const url = `https://listenbrainz.org/track/${data.payload.listens[0].track_metadata.additional_info.recording_mbid}`;

	const linkEl = document.querySelector(".last-playing > .song");
	const songEl = document.querySelector(".last-playing > .song > span");
	const artistEl = document.querySelector(".last-playing > .artist");

	linkEl.setAttribute("href", url);
	songEl.innerHTML = song;
	artistEl.innerHTML = artist;
})();
