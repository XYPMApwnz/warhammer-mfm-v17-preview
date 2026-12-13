import {loadImportHeaderContext} from '../../shared/roster-v2/import.mjs?wh-pwa=21ae2ae66d408265';
import {createRosterRuntime,createRosterService,rejectRosterImport} from '../../shared/roster-v2/runtime.mjs?wh-pwa=21ae2ae66d408265';
import {createRosterConditionBinding} from '../../shared/roster-v2/condition-binding.mjs?wh-pwa=21ae2ae66d408265';
import {evaluatePredicate,evaluateRole,validatePredicate,publicResult} from './rule-contract-schema.mjs?wh-pwa=21ae2ae66d408265';
import {parse} from '../../shared/roster-v2/parser.mjs?wh-pwa=21ae2ae66d408265';
import {importNewRecruit} from '../../shared/roster-v2/import.mjs?wh-pwa=21ae2ae66d408265';
import {buildImportBindings} from './roster-import-bindings.mjs?wh-pwa=21ae2ae66d408265';
import {validateRoster} from '../../shared/roster-v2/context.mjs?wh-pwa=21ae2ae66d408265';
import {inspectInstrumentSelections} from './instrument-selections.mjs?wh-pwa=21ae2ae66d408265';
import {createExportFactionCheck,exportFactionError} from '../../shared/roster-v2/export-faction.mjs?wh-pwa=21ae2ae66d408265';

/** Book title and the owner-provided New Recruit catalogue name. No DG BSData
 * catalogue snapshot is enrolled; the accepted owner export records this label. */
export const factionIdentityLabels=Object.freeze(['Death Guard','Chaos - Death Guard']);

export function createDGRosterRuntime(book) {
  const runtime=createRosterRuntime(book,{parse,...createRosterConditionBinding({book,
    schema:{evaluatePredicate,evaluateRole,validatePredicate,publicResult}})});
  const metadata=buildImportBindings(book);
  const acceptsFaction=createExportFactionCheck({factionIdentityLabels,allowNormalizedEmptyFaction:true});
  const load=runtime.load;
  runtime.load=snapshot=>{
    const verified=validateRoster(book,snapshot,book.rosterAttachmentPolicies),issues=inspectInstrumentSelections(book,verified);
    if(issues.length)throw new TypeError(issues[0].message);
    return load(verified);
  };
  // The book input boundary supplies canonical caption references and checks
  // source equipment restrictions before the shared runtime executes effects.
  const importCandidate=(text,bindings)=>{
    const result=importNewRecruit(text,{parse,bindings,book,...metadata});
    if(!acceptsFaction(result.draft?.metadata.faction))
      return rejectRosterImport({...result,status:'INVALID',roster:null,needsBindings:[],
        errors:[exportFactionError(result.draft.metadata.faction,factionIdentityLabels[0])]});
    if(result.status==='READY') {
      const issues=inspectInstrumentSelections(book,result.roster);
      if(issues.length)return rejectRosterImport({...result,status:issues.some(issue=>!issue.unresolved)?'INVALID':'NEEDS_BINDINGS',
        candidateRoster:result.roster,roster:null,needsBindings:issues.filter(issue=>issue.unresolved),errors:issues.filter(issue=>!issue.unresolved)});
    }
    return result;
  };
  return createRosterService({runtime,importCandidate});
}

export async function createBrowserRoster({fetch:read=globalThis.fetch,presentation}={}) {
  const response=await read(new URL('./generated/rule-contract-effective.json?wh-pwa=21ae2ae66d408265',import.meta.url));
  if(!response.ok)throw new Error('Canonical Rule Contract snapshot unavailable');
  return createDGRosterRuntime(await loadImportHeaderContext(await response.json(),import.meta.url,read,presentation));
}
