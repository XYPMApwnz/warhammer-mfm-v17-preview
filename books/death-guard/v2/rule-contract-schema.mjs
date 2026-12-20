/** DG owns its vocabulary; shared code owns the typed validation/evaluation kernel. */
import {createRuleContractSchema} from '../../shared/rule-contract-v2/schema.mjs?wh-pwa=265e9f9d08f16e29';
import {stateFields} from './rule-contract-state-fields.mjs?wh-pwa=265e9f9d08f16e29';

const schema=createRuleContractSchema({
  stateFields,
  modelAbilities:['Deadly Demise'],
  contractSchema:'death-guard-rule-contract/v2'
});
export const {subjects,levels,publicResult,predicateTypes,
  validatePredicate,validateContracts,validateContractDeclarations,evaluatePredicate,evaluateRole}=schema;
