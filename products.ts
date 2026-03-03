import { z } from 'zod';

export const ProductSchema = z.object({
  name:      z.string(),
  price:     z.number(),
  type:      z.enum(['dry', 'wet', 'raw', 'treat']),
  weight:    z.string(),
  nutrients: z.object({
    protein:  z.string(),
    fat:      z.string(),
    fiber:    z.string(),
    moisture: z.string(),
  }),
});

export type Product = z.infer<typeof ProductSchema>;

export const CatAgeSchema = z.enum(['adult', 'small', 'both']);
export type CatAge = z.infer<typeof CatAgeSchema>;

export const CatProductSchema = ProductSchema.extend({
  age: CatAgeSchema,
});
export type CatProduct = z.infer<typeof CatProductSchema>;

export const dogProducts: Product[] = [
  {
    name:      'Royal Canin Maxi Adult',
    price:     3850,
    type:      'dry',
    weight:    '4kg',
    nutrients: { protein: '26%', fat: '14%', fiber: '2.4%', moisture: '10%' },
  },
  {
    name:      'Pedigree Adult Chicken & Rice',
    price:     1540,
    type:      'dry',
    weight:    '3kg',
    nutrients: { protein: '21%', fat: '10%', fiber: '3%', moisture: '12%' },
  },
  {
    name:      "Hill's Science Diet Senior",
    price:     4350,
    type:      'dry',
    weight:    '4kg',
    nutrients: { protein: '16%', fat: '10.5%', fiber: '2.5%', moisture: '10%' },
  },
  {
    name:      'Orijen Original Dry',
    price:     7500,
    type:      'dry',
    weight:    '2kg',
    nutrients: { protein: '38%', fat: '18%', fiber: '4%', moisture: '10%' },
  },
  {
    name:      'Acana Puppy & Junior',
    price:     6200,
    type:      'dry',
    weight:    '2kg',
    nutrients: { protein: '31%', fat: '17%', fiber: '5%', moisture: '10%' },
  },
  {
    name:      'Blue Buffalo Life Protection Adult',
    price:     3350,
    type:      'dry',
    weight:    '2.7kg',
    nutrients: { protein: '26%', fat: '15%', fiber: '4%', moisture: '10%' },
  },
  {
    name:      'Purina Pro Plan Sport',
    price:     5200,
    type:      'dry',
    weight:    '3kg',
    nutrients: { protein: '30%', fat: '20%', fiber: '3%', moisture: '12%' },
  },
  {
    name:      'Taste of the Wild Pacific Stream',
    price:     4600,
    type:      'dry',
    weight:    '2.27kg',
    nutrients: { protein: '25%', fat: '15%', fiber: '3%', moisture: '10%' },
  },
  {
    name:      'Wellness Core Grain-Free Adult',
    price:     5650,
    type:      'dry',
    weight:    '1.8kg',
    nutrients: { protein: '34%', fat: '16%', fiber: '4%', moisture: '10%' },
  },
  {
    name:      'Iams ProActive Health Adult',
    price:     1920,
    type:      'dry',
    weight:    '3kg',
    nutrients: { protein: '22%', fat: '12%', fiber: '2.5%', moisture: '12%' },
  },
  {
    name:      'Royal Canin Puppy Mousse',
    price:     270,
    type:      'wet',
    weight:    '195g',
    nutrients: { protein: '9%', fat: '5%', fiber: '0.5%', moisture: '78%' },
  },
  {
    name:      'Pedigree Chicken in Jelly',
    price:     125,
    type:      'wet',
    weight:    '400g',
    nutrients: { protein: '8%', fat: '4%', fiber: '0.5%', moisture: '82%' },
  },
  {
    name:      "Hill's Science Diet Wet Senior",
    price:     380,
    type:      'wet',
    weight:    '370g',
    nutrients: { protein: '7.5%', fat: '5.5%', fiber: '1%', moisture: '80%' },
  },
  {
    name:      'Cesar Grilled Chicken',
    price:     165,
    type:      'wet',
    weight:    '150g',
    nutrients: { protein: '10%', fat: '6%', fiber: '0.5%', moisture: '80%' },
  },
  {
    name:      'Purina ONE Grain Free Wet',
    price:     235,
    type:      'wet',
    weight:    '375g',
    nutrients: { protein: '11%', fat: '4.5%', fiber: '0.8%', moisture: '80%' },
  },
  {
    name:      'Primal Freeze-Dried Beef',
    price:     2350,
    type:      'raw',
    weight:    '340g',
    nutrients: { protein: '44%', fat: '30%', fiber: '1%', moisture: '5%' },
  },
  {
    name:      "Stella & Chewy's Raw Coated Kibble",
    price:     3000,
    type:      'raw',
    weight:    '1.36kg',
    nutrients: { protein: '36%', fat: '16%', fiber: '4%', moisture: '8%' },
  },
  {
    name:      'ZiwiPeak Air-Dried Lamb',
    price:     3500,
    type:      'raw',
    weight:    '454g',
    nutrients: { protein: '38%', fat: '30%', fiber: '2%', moisture: '14%' },
  },
  {
    name:      'Milk-Bone Original Treats',
    price:     750,
    type:      'treat',
    weight:    '450g',
    nutrients: { protein: '10%', fat: '3%', fiber: '2%', moisture: '12%' },
  },
  {
    name:      "Zuke's Mini Naturals Chicken",
    price:     1050,
    type:      'treat',
    weight:    '170g',
    nutrients: { protein: '16%', fat: '6%', fiber: '3%', moisture: '14%' },
  },
];







export const catProducts: CatProduct[] = [

  {
    name:      'Royal Canin Indoor Adult',
    price:     2850,
    type:      'dry',
    weight:    '2kg',
    age:       'adult',
    nutrients: { protein: '28%', fat: '12%', fiber: '6.3%', moisture: '10%' },
  },
  {
    name:      "Hill's Science Diet Adult",
    price:     3200,
    type:      'dry',
    weight:    '1.6kg',
    age:       'adult',
    nutrients: { protein: '34.5%', fat: '18.5%', fiber: '1.3%', moisture: '10%' },
  },
  {
    name:      'Purina One Indoor Advantage',
    price:     1850,
    type:      'dry',
    weight:    '1.4kg',
    age:       'adult',
    nutrients: { protein: '38%', fat: '13%', fiber: '2%', moisture: '12%' },
  },
  {
    name:      'Taste of the Wild Rocky Mountain Adult',
    price:     4100,
    type:      'dry',
    weight:    '2.27kg',
    age:       'adult',
    nutrients: { protein: '42%', fat: '16%', fiber: '3%', moisture: '10%' },
  },
  {
    name:      'Iams Proactive Health Adult Cat',
    price:     1400,
    type:      'dry',
    weight:    '1.5kg',
    age:       'adult',
    nutrients: { protein: '32%', fat: '13%', fiber: '2.5%', moisture: '12%' },
  },
  {
    name:      'Whiskas Adult Tuna in Jelly',
    price:     95,
    type:      'wet',
    weight:    '85g',
    age:       'adult',
    nutrients: { protein: '10%', fat: '4%', fiber: '0.3%', moisture: '82%' },
  },
  {
    name:      "Hill's Science Diet Wet Adult",
    price:     310,
    type:      'wet',
    weight:    '156g',
    age:       'adult',
    nutrients: { protein: '9%', fat: '5.5%', fiber: '0.5%', moisture: '78%' },
  },
  {
    name:      'Purina Fancy Feast Adult Salmon',
    price:     130,
    type:      'wet',
    weight:    '85g',
    age:       'adult',
    nutrients: { protein: '11%', fat: '4%', fiber: '0.2%', moisture: '82%' },
  },
  {
    name:      'Primal Freeze-Dried Cat Adult',
    price:     2200,
    type:      'raw',
    weight:    '226g',
    age:       'adult',
    nutrients: { protein: '46%', fat: '28%', fiber: '1%', moisture: '5%' },
  },
  {
    name:      'Temptations Classic Treats Adult',
    price:     680,
    type:      'treat',
    weight:    '180g',
    age:       'adult',
    nutrients: { protein: '28%', fat: '8%', fiber: '2%', moisture: '12%' },
  },

  // ── Small / Kitten ────────────────────────────────────────────
  {
    name:      'Royal Canin Mother & Babycat',
    price:     2650,
    type:      'dry',
    weight:    '2kg',
    age:       'small',
    nutrients: { protein: '34%', fat: '18%', fiber: '1.5%', moisture: '10%' },
  },
  {
    name:      'Orijen Cat & Kitten',
    price:     6800,
    type:      'dry',
    weight:    '1.8kg',
    age:       'small',
    nutrients: { protein: '40%', fat: '20%', fiber: '4%', moisture: '10%' },
  },
  {
    name:      'Wellness Complete Health Kitten',
    price:     3750,
    type:      'dry',
    weight:    '1.36kg',
    age:       'small',
    nutrients: { protein: '40%', fat: '18%', fiber: '3.5%', moisture: '10%' },
  },
  {
    name:      'Royal Canin Kitten Instinctive Wet',
    price:     220,
    type:      'wet',
    weight:    '85g',
    age:       'small',
    nutrients: { protein: '12%', fat: '4%', fiber: '0.3%', moisture: '80%' },
  },
  {
    name:      'Purina Pro Plan Kitten Wet',
    price:     195,
    type:      'wet',
    weight:    '85g',
    age:       'small',
    nutrients: { protein: '13%', fat: '5%', fiber: '0.5%', moisture: '78%' },
  },

  // ── Both (all life stages) ────────────────────────────────────
  {
    name:      'Acana Pacifica Cat',
    price:     5500,
    type:      'dry',
    weight:    '1.8kg',
    age:       'both',
    nutrients: { protein: '37%', fat: '18%', fiber: '5%', moisture: '10%' },
  },
  {
    name:      'Blue Buffalo Sensitive Stomach',
    price:     2950,
    type:      'dry',
    weight:    '1.5kg',
    age:       'both',
    nutrients: { protein: '30%', fat: '12%', fiber: '5%', moisture: '10%' },
  },
  {
    name:      'Whiskas Dry Tuna',
    price:     650,
    type:      'dry',
    weight:    '1.2kg',
    age:       'both',
    nutrients: { protein: '30%', fat: '10%', fiber: '3%', moisture: '12%' },
  },
  {
    name:      "Stella & Chewy's Raw Cat",
    price:     2800,
    type:      'raw',
    weight:    '283g',
    age:       'both',
    nutrients: { protein: '48%', fat: '25%', fiber: '1.5%', moisture: '6%' },
  },
  {
    name:      'Greenies Dental Treats',
    price:     920,
    type:      'treat',
    weight:    '130g',
    age:       'both',
    nutrients: { protein: '30%', fat: '7%', fiber: '2%', moisture: '10%' },
  },
];