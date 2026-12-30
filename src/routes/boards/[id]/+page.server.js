import { getBoardView } from '#lib/server/views.js';

/** @type {import('./$types').PageServerLoad} */
export const load = ({ params, locals }) => getBoardView(locals, params.id);
