import { INTERNAL_API_URL } from '$env/static/private';

export const load = async ({ fetch, params }) => {
  const { slug } = params;
  const res = await fetch(`${INTERNAL_API_URL}/library/${slug}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch from ${INTERNAL_API_URL}/library/${slug}`);
  }
  const media = await res.json();
  return { media };
}