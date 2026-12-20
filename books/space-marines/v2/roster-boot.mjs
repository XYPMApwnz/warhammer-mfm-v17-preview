import {loadImportHeaderContext} from '../../shared/roster-v2/import.mjs?wh-pwa=265e9f9d08f16e29';
/** Existing isolated Army Book roster-service entry point. Registration and
 * navigation remain deferred; no production Home route is added here. */
export {createSpaceMarinesRosterService} from './roster-import.mjs?wh-pwa=265e9f9d08f16e29';
import {createSpaceMarinesRosterService} from './roster-import.mjs?wh-pwa=265e9f9d08f16e29';
export async function createBrowserRoster({fetch:read=globalThis.fetch,presentation}={}){
  const response=await read(new URL('./generated/roster-import.json?wh-pwa=265e9f9d08f16e29',import.meta.url));
  if(!response.ok)throw new Error('Space Marines native roster input unavailable');
  return createSpaceMarinesRosterService(await loadImportHeaderContext(await response.json(),import.meta.url,read,presentation));
}
