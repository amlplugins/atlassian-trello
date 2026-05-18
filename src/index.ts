/**
 * @amlplugins/atlassian-trello
 *
 * Thin namespaced re-export of the native trello.js SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Trello REST API — boards, lists, cards, checklists, labels, members, organizations.
 */

import * as _sdk from "trello.js";
export * from "trello.js";
export { _sdk as sdk };
export default _sdk;
