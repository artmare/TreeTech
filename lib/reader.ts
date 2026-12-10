import 'server-only';
import { createReader } from '@keystatic/core/reader';
import keystaticConfig from '../keystatic.config';

/** Single reader instance; content is read at build time for static pages. */
export const reader = createReader(process.cwd(), keystaticConfig);
