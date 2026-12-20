import {createRosterAttachmentService} from '../../shared/roster-v2/attachment-service.mjs?wh-pwa=265e9f9d08f16e29';
import {changeAttachment,predicateContext} from '../../shared/roster-v2/context.mjs?wh-pwa=265e9f9d08f16e29';
import {prepareRosterConditionExecution} from '../../shared/roster-v2/condition-context.mjs?wh-pwa=265e9f9d08f16e29';
import {projectEffectiveInstance} from '../../shared/roster-v2/effective-instance.mjs?wh-pwa=265e9f9d08f16e29';
import {createECRosterImport} from './roster-import.mjs?wh-pwa=265e9f9d08f16e29';
import {createFormationContext} from './rule-contract-formation-context.mjs?wh-pwa=265e9f9d08f16e29';
import {commitRosterImport} from '../../shared/roster-v2/runtime.mjs?wh-pwa=265e9f9d08f16e29';
const clone=structuredClone;
const reject=(ok,message)=>{if(!ok)throw new TypeError(message);};

/** EC orchestration only. No army-builder validation or battle-step inference. */
export function createECRosterAttachments(book,schema) {
  book=clone(book);
  reject(book.bookId==='emperors-children'&&typeof schema?.evaluatePredicate==='function','Invalid EC attachment inputs');
  const policies=book.rosterAttachmentPolicies,expected=book.mfmImportReferences.leaderEligibilityBindings.flatMap(b=>
    b.targetUnitIds.map(targetId=>({sourceId:b.sourceUnitId,targetId,role:'LEADER',additionalLeaders:0,sourceIds:[b.sourceEntityId],mfmReferenceId:b.mfmRecordId})));
  reject(JSON.stringify(policies)===JSON.stringify(expected)&&policies.length===8,'Unconfirmed EC attachment relation');
  const freshImport=()=>createECRosterImport(book);
  const attachments=createRosterAttachmentService(book,{policies,importService:freshImport()});
  let projection=null;
  const service={
    get state(){return attachments.state;},get projection(){return projection?clone(projection):null;},
    get groups(){return attachments.groups;},get adjudications(){return clone(book.rosterAttachmentAdjudications);},
    draft:text=>freshImport().draft(text),snapshot:()=>attachments.snapshot(),
    import(text,bindings={},options) {
      const result=freshImport().import(text,bindings);
      return {...commitRosterImport(result,service.state,service.load,options),legality:'NOT_ASSESSED',attachmentAdjudications:service.adjudications};
    },
    load(snapshot) {
      // Revalidate canonical import ownership independently of current edges.
      // Never write attachments back into the original import service/state.
      const original=clone(snapshot),imported=freshImport().load({...original,attachments:[]});
      const next=prepareRosterConditionExecution(book,{...imported,attachments:original.attachments},
        {createContext:(book,state)=>createFormationContext(book,state,schema)});
      // Commit only after all validation/recompute succeeds, including any
      // explicitly supplied historical snapshot. Failure preserves prior state.
      attachments.load(next.state);projection=next.projection;return service.state;
    },
    candidates:bodyguardId=>attachments.candidates(bodyguardId),
    attach:(bodyguardId,participantId)=>service.load(changeAttachment(book,attachments.state,policies,'ATTACH',participantId,bodyguardId)),
    detach:participantId=>service.load(changeAttachment(book,attachments.state,policies,'DETACH',participantId)),
    reattach:(bodyguardId,participantId)=>service.load(changeAttachment(book,attachments.state,policies,'REATTACH',participantId,bodyguardId)),
    context:(instanceId,subject='UNIT',scopeId)=>predicateContext(attachments.state,projection,instanceId,subject,scopeId),
    modelScopes:instanceId=>attachments.modelScopes(instanceId),
    effective(instanceId){
      const state=attachments.state,evaluator=createFormationContext(book,state,schema);
      return projectEffectiveInstance(book,projection,instanceId,{state,evaluatePredicate:evaluator.evaluatePredicate});
    }
  };
  return service;
}
