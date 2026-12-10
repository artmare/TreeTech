import { makeRouteHandler } from '@keystatic/next/route-handler';
import config from '../../../../keystatic.config';

const handlers = makeRouteHandler({ config });
const disabled = () => new Response('Not found', { status: 404 });
const enabled = process.env.NODE_ENV !== 'production' || process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE === 'github';

export const GET = enabled ? handlers.GET : disabled;
export const POST = enabled ? handlers.POST : disabled;
