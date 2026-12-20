/** Existing V2 predicates only. Physical presence comes from actual rows;
 * Chapter comes from reviewed Faction facts, never consumer choice or extras. */
import {createRuleContractSchema} from '../../shared/rule-contract-v2/schema.mjs?wh-pwa=265e9f9d08f16e29';
import {physicalPresenceBindings} from './rule-contract-declarations.mjs?wh-pwa=265e9f9d08f16e29';
import {resolvePhysicalChapterContexts} from './physical-chapter.mjs?wh-pwa=265e9f9d08f16e29';
import {createRosterConditionBinding} from '../../shared/roster-v2/condition-binding.mjs?wh-pwa=265e9f9d08f16e29';
export function createDarkAngelsRuleSchema({state,book,conditionInputs=[]}={}){
 const stateFields={};
 for(const key of ['attached','equipmentRequirementSatisfied','smEquipmentBearerSatisfied','smPermanentAssaultSource','daAncientPresent','daChampionPresent','daArmyMembershipProven'])stateFields[key]={contextLevel:'ROSTER',valueType:'boolean'};
 for(const key of ['smPhysicalUnitInstanceId','smPhysicalModelScopeId'])stateFields[key]={contextLevel:'ROSTER',valueType:'string'};
 for(const key of ['daPhysicalChapter','daChapterContextStatus'])stateFields[key]={contextLevel:'ROSTER',valueType:'string'};
 stateFields.battleConditionSatisfied={contextLevel:'BATTLE',valueType:'boolean'};
 const schema=createRuleContractSchema({stateFields,modelAbilities:['Deep Strike']});
 const chapters=book&&state?resolvePhysicalChapterContexts(book,state):[];
 const bound=createRosterConditionBinding({book,state,schema,inputs:[...conditionInputs,
  {key:'physicalProfilePresent',presenceBindings:physicalPresenceBindings,chapterFacts:chapters,armyProvenStatus:'DA_ARMY_CONTEXT_PROVEN'}]});
 return {...bound,bindPhysicalContext:bound.bindContext,physicalChapterContexts:structuredClone(chapters)};
}
