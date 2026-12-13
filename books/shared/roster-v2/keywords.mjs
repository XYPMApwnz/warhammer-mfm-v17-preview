/** Read keyword facts without changing their source representation or executing
 * grants. Passports choose the native layout; physical projections stay separate. */

import {loadRuntimeJSON} from '../source-refs-v2/source-catalog.mjs?wh-pwa=21ae2ae66d408265';
import {keywordAccess as access} from '../keyword-values.mjs?wh-pwa=21ae2ae66d408265';
const configs=await Promise.all([
  loadRuntimeJSON(new URL('../../space-marines/book.config.json?wh-pwa=21ae2ae66d408265',import.meta.url)),
  loadRuntimeJSON(new URL('../../blood-angels/book.config.json?wh-pwa=21ae2ae66d408265',import.meta.url)),
  loadRuntimeJSON(new URL('../../dark-angels/book.config.json?wh-pwa=21ae2ae66d408265',import.meta.url)),
  loadRuntimeJSON(new URL('../../adeptus-mechanicus/book.config.json?wh-pwa=21ae2ae66d408265',import.meta.url)),
  loadRuntimeJSON(new URL('../../chaos-space-marines/book.config.json?wh-pwa=21ae2ae66d408265',import.meta.url)),
  loadRuntimeJSON(new URL('../../death-guard/book.config.json?wh-pwa=21ae2ae66d408265',import.meta.url)),
  loadRuntimeJSON(new URL('../../tau-empire/book.config.json?wh-pwa=21ae2ae66d408265',import.meta.url)),
  loadRuntimeJSON(new URL('../../tyranids/book.config.json?wh-pwa=21ae2ae66d408265',import.meta.url)),
  loadRuntimeJSON(new URL('../../emperors-children/book.config.json?wh-pwa=21ae2ae66d408265',import.meta.url))
]);
access.registerKeywordPassports(configs);
export const {KEYWORD_FORMATS,createKeywordAccess,keywordField,requiredKeywordField,keywordValues,hasKeyword,keywordGroups,keywordScopeGroups,keywordScopesForUnit,profileKeywordScopeIds}=access;
