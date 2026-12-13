/** DG owns its vocabulary; shared code owns the typed validation/evaluation kernel. */
import {createRuleContractSchema} from '../../shared/rule-contract-v2/schema.mjs?wh-pwa=21ae2ae66d408265';
import {stateFields} from './rule-contract-state-fields.mjs?wh-pwa=21ae2ae66d408265';

const schema=createRuleContractSchema({
  stateFields,
  modelAbilities:['Deadly Demise'],
  contractSchema:'death-guard-rule-contract/v2'
});
export const {subjects,levels,publicResult,predicateTypes,
  validatePredicate,validateContracts,validateContractDeclarations,evaluatePredicate,evaluateRole}=schema;
