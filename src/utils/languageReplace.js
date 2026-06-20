import { TERM_MAP } from '../constants/termMap.js';

/**
 * Replace medical jargon with simple language if simpleMode is true.
 * @param {string} text
 * @param {boolean} simpleMode
 * @returns {string}
 */
export function simplify(text, simpleMode) {
  if (!simpleMode || typeof text !== 'string') return text;
  let result = text;
  Object.entries(TERM_MAP).forEach(([term, replacement]) => {
    result = result.replaceAll(term, replacement);
  });
  return result;
}
