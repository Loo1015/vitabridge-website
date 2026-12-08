import type { APIRoute } from 'astro';
import { getRelease } from '@utils/release';

export const GET: APIRoute = async () => Response.json(await getRelease());
