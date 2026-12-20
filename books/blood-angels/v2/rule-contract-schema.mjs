/** Reuse the existing physical/state predicates; no Chapter inference. */
import {createSpaceMarinesRuleSchema} from '../../space-marines/v2/rule-contract-schema.mjs?wh-pwa=265e9f9d08f16e29';
export function createBloodAngelsRuleSchema(options={}){
 const schema=createSpaceMarinesRuleSchema(options);
 return {...schema,bindPhysicalContext:schema.bindContext};
}
