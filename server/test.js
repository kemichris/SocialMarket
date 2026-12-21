import { PricingRule } from './prisma/model.js';

const PRICING_RULE_ID = '85b1f164-a1fd-44f2-9eae-4e262c9e237d';

const deletePricingRule = async () => {
    try {
        const existingRule = await PricingRule
            .where({ id: PRICING_RULE_ID })
            .first();

        if (!existingRule) {
            console.log('Pricing rule not found.');
            return;
        }

        console.log('Pricing rule found:', existingRule);

        await PricingRule
    .where({ id: PRICING_RULE_ID })
    .delete();

console.log('Pricing rule deleted successfully.');

    } catch (error) {
        console.error('Operation failed:', error.message);
    }
};

deletePricingRule();