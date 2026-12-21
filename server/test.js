
import {
    PricingRule,
} from './prisma/model.js';

import {
    createPricingRule,
    getPricingRules,
    getPricingRuleById,
    calculateServicePrice,
    updatePricingRule,
} from './services/pricing.service.js';

const SERVICE_ID = '22051e15-38cc-4543-99e2-52d28e13f028';
const COUNTRY_ID = 'c5525146-d269-475f-9124-ec0e552444de';

const runTest = async () => {
    try {
        console.log('\n--- PRICING SERVICE TEST ---');

        // 1. Create pricing rule.
        const existingRule = await PricingRule
            .where({ serviceId: SERVICE_ID })
            .first();

        if (!existingRule) {
            throw new Error('No pricing rule found for this service.');
        }

        const createdRule = await getPricingRuleById(existingRule.id);

        console.log('Existing pricing rule:', createdRule);

        // 2. Check raw database value.
        console.log('\n2. Checking database value...');

        const databaseRule = await PricingRule
            .where({ id: createdRule.id })
            .first();

        console.log('Database markup (kobo):', databaseRule.markupValue);

        // 3. Retrieve pricing rule.
        console.log('\n3. Retrieving pricing rule...');

        const retrievedRule = await getPricingRuleById(createdRule.id);

        console.log('Returned markup (naira):', retrievedRule.markupValue);

        // 4. Retrieve pricing rules.
        console.log('\n4. Retrieving pricing rules...');

        const rules = await getPricingRules(1, 10, {
            serviceId: SERVICE_ID,
        });

        console.log('Pricing rules:', rules);

        // 5. Update markup.
        console.log('\n5. Updating markup...');

        const updatedRule = await updatePricingRule(createdRule.id, {
            markupValue: 70,
        });

        console.log('Updated rule:', updatedRule);

        // 6. Calculate selling price.
        console.log('\n6. Calculating selling price...');

        const price = await calculateServicePrice(
            SERVICE_ID,
            COUNTRY_ID
        );

        console.log('Price calculation:', price);

        console.log('\n--- TEST COMPLETED ---');

    } catch (error) {
        console.error('\nTEST FAILED:', error.message);
    }
};

runTest();
