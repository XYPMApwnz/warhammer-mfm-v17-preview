import {loadImportHeaderContext} from '../../shared/roster-v2/import.mjs?wh-pwa=265e9f9d08f16e29';
/** Existing browser-native roster-service entry, without app registration. */
export {createDarkAngelsRosterService} from './roster-import.mjs?wh-pwa=265e9f9d08f16e29';
import {createDarkAngelsRosterService} from './roster-import.mjs?wh-pwa=265e9f9d08f16e29';
export async function createBrowserRoster({fetch:read=globalThis.fetch,presentation}={}){
 const response=await read(new URL('./generated/roster-import.json?wh-pwa=265e9f9d08f16e29',import.meta.url));
 if(!response.ok)throw new Error('Dark Angels native roster input unavailable');
 return createDarkAngelsRosterService(await loadImportHeaderContext(await response.json(),import.meta.url,read,presentation));
}
