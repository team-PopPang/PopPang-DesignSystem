import { readFileSync } from 'node:fs';
import { loadSet } from '../../src/model/load.mjs';

const root = new URL('../../', import.meta.url).pathname;
export const appModel = () => loadSet(`${root}tokens/app/`, 'app');
export const webModel = () => loadSet(`${root}tokens/web/`, 'web');
export const sourceVersion = () => JSON.parse(readFileSync(`${root}package.json`, 'utf8')).version;
export const expected = (name) => readFileSync(`${root}test/expected/${name}`, 'utf8');
