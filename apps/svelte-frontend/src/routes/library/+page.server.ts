import { INTERNAL_API_URL } from '$env/static/private';

export const load = async ({ fetch }) => {
  const res = await fetch(`${INTERNAL_API_URL}/library`);
  if (!res.ok) {
    throw new Error(`Failed to fetch from ${INTERNAL_API_URL}/library`)
  }
  const medias = await res.json();
  return { medias };
}