import {loadImportHeaderContext} from '../../shared/roster-v2/import.mjs?wh-pwa=21ae2ae66d408265';
import {createRosterRuntime,createRosterService} from '../../shared/roster-v2/runtime.mjs?wh-pwa=21ae2ae66d408265';
import {createRosterConditionBinding} from '../../shared/roster-v2/condition-binding.mjs?wh-pwa=21ae2ae66d408265';
import {createRuleContractSchema} from '../../shared/rule-contract-v2/schema.mjs?wh-pwa=21ae2ae66d408265';
import {parse} from '../../shared/roster-v2/parser.mjs?wh-pwa=21ae2ae66d408265';
import {createAdMechRosterImport,withEquipmentCaptionBindings} from './roster-import.mjs?wh-pwa=21ae2ae66d408265';
import {selections} from '../../shared/roster-v2/context.mjs?wh-pwa=21ae2ae66d408265';

/** Composition only: the existing import boundary and the existing shared
 * interpreter operate on the same canonical physical UNIT_INSTANCE snapshot. */
export function createAdMechRosterRuntime(book,metadata,{evaluator=createRuleContractSchema(book.rosterSchema)}={}) {
  book=withEquipmentCaptionBindings(book);
  const runtime=createRosterRuntime(book,{parse,...createRosterConditionBinding({book,schema:evaluator})});
  const importer=createAdMechRosterImport(book,metadata);
  const load=runtime.load;
  runtime.load=snapshot=>{
    const restored=structuredClone(snapshot);
    for(const unit of restored.units)for(const selection of selections(unit)) {
      if(selection.sourceReferences?.some(reference=>reference.caption))continue;
      const binding=book.rosterEquipmentCaptionBindings.find(binding=>
        binding.ownerId===unit.canonicalUnitId&&selection.canonicalProfileIds.length===0&&
        selection.canonicalEquipmentIds.length===1&&selection.canonicalEquipmentIds[0]===binding.canonicalEquipmentIds[0]&&
        JSON.stringify(selection.canonicalFieldPaths)===JSON.stringify(binding.canonicalFieldPaths));
      if(!binding)continue;
      // Older saved rosters keep their exact selected source identity. Restore
      // only its declared display reference, without resolving a MODEL bearer.
      selection.sourceReferences??=[];
      for(const reference of binding.sourceReferences)if(!selection.sourceReferences.some(existing=>
        existing.entityId===reference.entityId&&existing.path===reference.path))
        selection.sourceReferences.push(structuredClone(reference));
    }
    return load(restored);
  };
  return createRosterService({runtime,draft:text=>importer.draft(text),
    importCandidate:(text,bindings)=>importer.import(text,bindings)});
}
export async function createBrowserRoster({fetch:read=globalThis.fetch,presentation}={}) {
  const readJson=async path=>{
    const response=await read(new URL(path,import.meta.url));
    if(!response.ok)throw new TypeError('Canonical roster input unavailable');
    return response.json();
  };
  const [book,metadata]=await Promise.all([readJson('./generated/roster-runtime.json'),readJson('./roster-import-aliases.json')]);
  return createAdMechRosterRuntime(await loadImportHeaderContext(book,import.meta.url,read,presentation),metadata);
}
