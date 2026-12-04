// @ts-check

/** @typedef { import("rollup").Plugin } Plugin */

/**
 * Rollup plugin for bookmarklet.
 * It adds `javascript:` prefix to code.
 * @returns {Plugin} plugin
 * @see https://en.wikipedia.org/wiki/Bookmarklet
 */
module.exports = function bookmarklet () {
  return {
    name: 'bookmarklet',
    renderChunk: (code) => {
      return {
        code: `javascript:${code}`
      }
    }
  }
}
