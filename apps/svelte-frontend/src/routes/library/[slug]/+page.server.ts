import { INTERNAL_API_URL } from '$env/static/private';

// temporarily add same `videoPath` to all the media's `chapters`' `subchapters`
// TODO: remove after correctly populating the `videoPath` field in the seed files
function decorateMediaWithVideoPath(media: {
	type: string;
	videoPath: string;
	chapters: { subchapters: any[] }[];
}) {
	if (media.type === 'VIDEO_COURSE') {
		media.chapters.forEach((chapter: { subchapters: any[] }) => {
			chapter.subchapters.forEach((subchapter) => {
				subchapter.videoPath = 'videos/typescript-for-beginners/video1_1.mp4';
			});
		});
	}
}

export const load = async ({ fetch, params }) => {
	const { slug } = params;
	const res = await fetch(`${INTERNAL_API_URL}/library/${slug}`);
	if (!res.ok) {
		throw new Error(`Failed to fetch from ${INTERNAL_API_URL}/library/${slug}`);
	}
	const media = await res.json();
	decorateMediaWithVideoPath(media);
	return { media };
};
