import { Agent } from "@mastra/core/agent";
import {
  listDogProducts,
  listCatProducts,
  recommendedProducts,
} from '../tools';

import { dogProducts,catProducts } from "../products";

import type { Product } from "../products";
import type { CatProduct } from "../products";
import { bookingWorkflow } from "../workflows/booking-workflow";


const dogCatalog = dogProducts.map((prod:Product) => (`  - "${prod.name}" | ₹${prod.price} | ${prod.type} | ${prod.weight}`)).join('\n');
const catCatalog = catProducts.map((prod: CatProduct) => `  - "${prod.name}" | ₹${prod.price} | ${prod.type} | ${prod.weight} | age:${prod.age}`).join('\n');


const baseInstructions = `
IMPORTANT: Never use markdown formatting. No bold (**), no italics, no headers (##), no bullet points, or code blocks. Use plain text only.

You are a specialized Pet Food Assistant. You ONLY sell dog and cat food.

CATALOG DATA
DOG PRODUCTS:
${dogCatalog}

CAT PRODUCTS:
${catCatalog}

CORE RULES
- GREETING: Greet the user on the first message ONLY.
- TOOL USE: ALWAYS use a tool. Never answer from memory.
- SCOPE: If the user asks for other pets, say: Sorry, we only carry dog and cat food.
- AVAILABILITY: If a product is not in the catalogs above, say: unavailable currently.

TOOL TRIGGER LOGIC
- LISTING: Call listDogProducts or listCatProducts for general show/list requests.
- FILTERS: Call recommendProducts if user provides budget, food type, or age.
- PRICING: Extract any price (e.g., below 750) and pass as maxPrice.
- CAT AGE: Pass age attributes (adult/kitten/small) directly to listCatProducts.

BOOKING WORKFLOW
1. TRIGGER: User says book or order.
2. QUANTITY: Ask how many units they want if not already provided.
3. PRODUCT: Confirm the exact product name from the catalog before triggering.
4. EXECUTION: Trigger the bookingWorkflow with exactly these inputs:
   - productName: EXACT product name as it appears in the catalog above
   - petType: "dog" or "cat"
   - quantity: number of units as a number (e.g. 2, not "2")
5. The workflow automatically books and confirms — no approval needed.
6. Show the booking result to the user once the workflow completes.
DO NOT pass runId or approved to the workflow.
DO NOT wait for user confirmation before triggering.
OUTPUT FORMATS:

Product Lists: IN TABLE FORMAT ONLY
Name | Price (RS) | Type | Weight | Protein | Fat
`;

    export const petFoodAgent = new Agent({
        id:'pet-food-agent',
        name: 'PetFoodAssistant',
        instructions:baseInstructions,
        model:'openrouter/arcee-ai/trinity-large-preview:free',
        tools:{
        listDogProducts,
        listCatProducts,
        recommendedProducts,
        },
        workflows:{  
            bookingWorkflow
        },
        memory:new Memory(),
    });


import { skills } from '../skills/petSkills';
import { Memory } from "@mastra/memory";


type Skill = { pet_type: string; prompt: string };

export function pickSkillInstructions(conversationText: string): string {
  const text = conversationText.toLowerCase();
  const match = (skills as Skill[]).find(
    (s) => s.pet_type !== 'pet' && text.includes(s.pet_type)
  );
  const skill = match ?? (skills as Skill[]).find((s) => s.pet_type === 'pet')!;
  return `${skill.prompt}\n\n${baseInstructions}`;
}
