import { makeRouteHandler } from '@keystatic/next/route-handler';
import config from '../../../../keystatic.config';
import { keystaticEnabled } from '../../../../lib/keystatic-mode';

const disabled = () => new Response('Not found', { status: 404 });

// Created only when enabled: makeRouteHandler validates the GitHub secrets eagerly.
const handlers = keystaticEnabled() ? makeRouteHandler({ config }) : { GET: disabled, POST: disabled };

export const GET = handlers.GET;
export const POST = handlers.POST;
