// Unique local content for the 10 neighborhood pages. ZIPs come from our service-area table and were checked against
// City of Houston super-neighborhood tables and ZIP maps. Keep claims general and factual; owner reviews before launch.
import { checkZip } from './service-area.js';

export const AREA_DATA = {
  '/appliance-repair-downtown-houston/': {
    name: 'Downtown Houston', short: 'Downtown',
    zips: ['77002', '77003', '77010'],
    places: ['Discovery Green', 'Theater District', 'Historic Market Square', 'Toyota Center', 'Buffalo Bayou Park', 'EaDo (East Downtown)'],
    intro: [
      'Downtown Houston is mostly high-rise condos, loft conversions and apartment towers, so an appliance call here is rarely the same as a house call. Kitchens are compact, refrigerators are often built in or counter-depth, and many units have a stacked or all-in-one washer and dryer in a closet. We repair these appliances every week and bring the common parts for them.',
      'We cover the downtown core and the neighborhoods around it, including the Theater District, Market Square and EaDo. Because these ZIP codes are farther from our Katy Freeway base than most of our service area, the technician confirms the arrival window with you by phone when you book.',
    ],
    tips: [
      'Most towers require advance notice for the freight elevator or a loading-dock slot. Tell us the building name and floor when you book so we can plan the visit.',
      'Stacked and ventless (condensing) dryers clog differently from standard vented dryers. If yours takes two cycles to dry, that is usually a repair we can make in one visit.',
      'Built-in and counter-depth refrigerators are tight fits. We pull them out carefully to protect your floors and water line.',
      'Every repair starts with a $65 diagnostic fee that is applied toward the repair, and you get a clear quote before any work begins.',
    ],
    faq: [
      ['Can you repair appliances in a downtown high-rise or loft?', 'Yes. Tell us the building and floor when you book. Many buildings ask for a heads-up about the service elevator or parking, and we plan around it.'],
      ['Do you repair stacked and ventless dryers common in downtown condos?', 'Yes. We repair stacked washer-dryer units, condensing and heat-pump style dryers as well as standard vented dryers.'],
      ['Which ZIP codes do you serve in downtown Houston?', 'We serve 77002, 77003 and 77010. These are in our extended service area, so the technician confirms the arrival time by phone.'],
      ['Does the $65 diagnostic fee go toward the repair?', 'Yes. The $65 diagnostic is applied toward the cost of the repair if you go ahead with it.'],
    ],
    nearby: ['/appliance-repair-midtown/', '/appliance-repair-the-heights/', '/appliance-repair-montrose/'],
  },

  '/appliance-repair-midtown/': {
    name: 'Midtown', short: 'Midtown',
    zips: ['77004', '77002'],
    places: ['Midtown Park', 'Bagby Street', 'Main Street rail corridor', 'Ensemble / HCC', 'Cultural Arts and Entertainment District'],
    intro: [
      'Midtown sits just south of downtown, roughly between I-45, SH-288, US-59 and Bagby Street. The housing is a mix of newer apartment communities, townhomes and older bungalows on the quieter side streets, so we see everything from compact apartment appliances to full-size family kitchens.',
      'Apartment and townhome residents often call us for refrigerators that stop cooling, dishwashers that will not drain and washers that leak. We diagnose on the first visit and quote the repair before any work starts. Midtown ZIP codes are in our extended service area, so the technician confirms your arrival window by phone.',
    ],
    tips: [
      'If you rent, send us the appliance brand and model from the label inside the door or on the back. It speeds up the quote, and your landlord or property manager may need the repair summary.',
      'Townhomes often have washers and dryers on upper floors. Tell us when you book so we bring the right tools for a safe, leak-free repair.',
      'Older Midtown homes can have older 240-volt outlets and gas shutoffs. We check these during the dryer and range diagnostic.',
      'The $65 diagnostic is applied toward the repair.',
    ],
    faq: [
      ['Do you repair appliances in Midtown apartments and townhomes?', 'Yes. We repair refrigerators, washers, dryers, dishwashers, ovens and cooktops in apartments, townhomes and houses throughout Midtown.'],
      ['I rent. Can I book the repair myself?', 'You can book, but many leases require the landlord or property manager to approve repairs. Check with them first, and we can give you a written summary of the repair.'],
      ['Which ZIP codes do you serve around Midtown?', 'We serve 77004 and 77002. These are in our extended service area, so we confirm timing by phone when you book.'],
      ['How fast can you get here?', 'Call or send a request and we confirm the earliest slot, often the same day depending on the schedule.'],
    ],
    nearby: ['/appliance-repair-downtown-houston/', '/appliance-repair-montrose/', '/appliance-repair-west-university-place/'],
  },

  '/appliance-repair-montrose/': {
    name: 'Montrose', short: 'Montrose',
    zips: ['77006', '77098'],
    places: ['Menil Collection', 'Rothko Chapel', 'Lower Westheimer', 'Avondale', 'Neartown'],
    intro: [
      'Montrose is one of the most mixed neighborhoods in Houston: early-twentieth-century bungalows, renovated cottages, townhomes, and mid-rise condos, often within a few blocks of each other. That mix shapes the appliances we see here, from vintage gas ranges that people want to keep running to modern built-in refrigerators in new townhomes.',
      'Many Montrose homes were renovated in stages, so one kitchen can have appliances from different decades. We diagnose the machine in front of us, explain whether the repair is worth it, and give you a price before we start. Montrose ZIP codes are in our extended service area, so the technician confirms the arrival window by phone.',
    ],
    tips: [
      'In older homes, a dryer or range may sit on a circuit or gas line that was never updated. A diagnostic includes a quick check of the outlet, vent and shutoff.',
      'Vintage gas ranges often have parts that are hard to find. We tell you honestly if repair makes sense or if replacement is better.',
      'Condo residents: tell us the building and unit when you book, because some associations limit service hours.',
      'The $65 diagnostic is applied toward the repair.',
    ],
    faq: [
      ['Can you repair older gas ranges and ovens in Montrose bungalows?', 'Yes. We repair gas and electric ranges, ovens and cooktops, including older models. If a part is no longer available, we tell you before you spend money.'],
      ['Which ZIP codes do you serve in Montrose?', 'We serve 77006 and 77098. These are in our extended service area, so we confirm timing by phone.'],
      ['Do you repair built-in refrigerators in new Montrose townhomes?', 'Yes. We are licensed for refrigeration work and repair built-in, counter-depth and premium brands such as Sub-Zero, Thermador and Viking.'],
      ['Is there a fee just to come out?', 'There is a $65 diagnostic fee that is applied toward the repair if you proceed.'],
    ],
    nearby: ['/appliance-repair-river-oaks/', '/appliance-repair-midtown/', '/appliance-repair-the-heights/'],
  },

  '/appliance-repair-the-heights/': {
    name: 'The Heights', short: 'the Heights',
    zips: ['77008', '77007', '77009', '77022'],
    places: ['Heights Boulevard', '19th Street', 'White Oak Drive', 'Woodland Heights', 'Norhill', 'Shady Acres'],
    intro: [
      'The Heights is known for its historic bungalows and Victorian-era houses, with newer builds mixed in. Woodland Heights and Germantown are protected historic districts, so many kitchens here were updated inside older houses. That usually means a modern refrigerator or dishwasher next to older wiring, gas lines or vent runs.',
      'We repair refrigerators, washers, dryers, dishwashers, ovens and cooktops across the Heights, Woodland Heights, Norhill and Shady Acres. A diagnostic includes a look at the surroundings, such as the outlet, the vent and the water supply, because in older homes those are often the real cause. Some Heights ZIP codes are in our extended service area, so the technician confirms your arrival window by phone.',
    ],
    tips: [
      'In older Heights homes, a dryer that does not heat is often a long or kinked vent run as well as a bad part. We check both.',
      'Pier-and-beam houses can make washers vibrate. We look at leveling and the drain connection, not only the machine.',
      'If a gas appliance has a pilot or ignition problem, we check the shutoff and supply before opening the appliance.',
      'The $65 diagnostic is applied toward the repair, and you get a clear quote first.',
    ],
    faq: [
      ['Which ZIP codes do you serve in the Heights?', 'We serve 77008, 77007, 77009 and 77022. 77008 and 77007 are in our standard service area; 77009 and 77022 are in our extended area, so we confirm timing by phone.'],
      ['Do you work in Woodland Heights and Norhill?', 'Yes. Both are in ZIP 77009, which we serve.'],
      ['My dryer takes two cycles to dry in an older house. Is that the dryer?', 'It can be the vent. Long or crushed vent runs are common in older homes. A diagnostic checks the vent and the dryer so you only pay for what is actually needed.'],
      ['Do you repair gas ranges in the Heights?', 'Yes. We repair gas and electric ranges, ovens and cooktops, including older models.'],
    ],
    nearby: ['/appliance-repair-memorial/', '/appliance-repair-montrose/', '/appliance-repair-downtown-houston/'],
  },

  '/appliance-repair-river-oaks/': {
    name: 'River Oaks', short: 'River Oaks',
    zips: ['77019', '77027'],
    places: ['River Oaks Boulevard', 'River Oaks Shopping Center', 'Afton Oaks', 'Kirby Drive', 'Westheimer Road'],
    intro: [
      'River Oaks homes tend to have large, high-end kitchens with built-in and panel-ready appliances, such as Sub-Zero refrigerators, Wolf ranges, Thermador and Viking cooking equipment, and wine coolers. Those appliances are expensive to replace and are worth repairing properly.',
      'We are licensed for refrigeration work and EPA-certified for refrigerants, and we have more than 16 years of experience on premium brands. That matters for sealed-system problems in built-in refrigerators and wine coolers. 77019 sits right at the edge of our standard distance, and your technician confirms the arrival window by phone.',
    ],
    tips: [
      'For built-in and panel-ready refrigerators, do not move or pull the unit yourself. Call us first, because the panel and the water line can be damaged.',
      'Wine coolers and under-counter beverage units often stop cooling for a different reason than a regular refrigerator, so the repair is different.',
      'Premium ranges and ovens have control boards that can be repaired rather than replaced. We tell you the options.',
      'The $65 diagnostic is applied toward the repair, and we give you a clear quote before any work begins.',
    ],
    faq: [
      ['Do you repair Sub-Zero, Wolf, Thermador and Viking in River Oaks?', 'Yes. We repair premium built-in brands including Sub-Zero, Wolf, Thermador, Viking, JennAir and KitchenAid.'],
      ['Are you licensed to work on refrigerator sealed systems?', 'Yes. We are licensed for refrigeration work and EPA-certified for refrigerants, and the business is insured.'],
      ['Which ZIP codes do you serve in River Oaks?', 'We serve 77019 and 77027. 77027 is in our standard area and 77019 is at the edge, so we confirm timing by phone.'],
      ['Can you repair a wine cooler or beverage center?', 'Yes. We repair wine coolers, beverage centers and ice makers.'],
    ],
    nearby: ['/appliance-repair-galleria-uptown/', '/appliance-repair-montrose/', '/appliance-repair-west-university-place/'],
  },

  '/appliance-repair-galleria-uptown/': {
    name: 'Galleria / Uptown', short: 'the Galleria',
    zips: ['77056', '77057', '77027'],
    places: ['The Galleria', 'Uptown Park', 'Post Oak Boulevard', 'Briargrove', 'Williams Tower area'],
    intro: [
      'The Galleria and Uptown area has a lot of high-rise condos and townhomes next to older residential streets such as Briargrove. Many units have compact or built-in kitchens and a washer-dryer closet, so access and space are as important as the repair itself.',
      'We serve 77056, 77057 and 77027 as part of our standard service area, which makes this one of the quickest parts of town for us to reach. We repair refrigerators, ice makers, washers, dryers, dishwashers, ovens and cooktops, and we quote the repair before any work starts.',
    ],
    tips: [
      'In a high-rise, tell us the building name, unit and any elevator or parking rules when you book.',
      'Condo washer-dryer closets are tight. We check the vent, the drain and the water valves, because leaks in a unit can reach the neighbors below.',
      'For built-in refrigerators, share the brand and model from the label inside the fridge so we bring the right parts.',
      'The $65 diagnostic is applied toward the repair.',
    ],
    faq: [
      ['Do you serve the Galleria and Uptown?', 'Yes. We serve ZIP codes 77056, 77057 and 77027, which are in our standard service area.'],
      ['Can you repair appliances in a Galleria-area condo?', 'Yes. Tell us the building and unit and any access rules. We plan the visit around them.'],
      ['Do you repair built-in and luxury brands near the Galleria?', 'Yes. We repair Sub-Zero, Thermador, Viking, Wolf, JennAir, Bosch and other brands.'],
      ['What if the repair is not worth it?', 'We tell you honestly after the diagnostic. You decide, and the $65 diagnostic is applied if you go ahead.'],
    ],
    nearby: ['/appliance-repair-river-oaks/', '/appliance-repair-memorial/', '/appliance-repair-west-university-place/'],
  },

  '/appliance-repair-west-university-place/': {
    name: 'West University Place', short: 'West U',
    zips: ['77005'],
    places: ['Rice Village', 'Rice University', 'Weslayan Street', 'Southside Place', 'Braeswood Place'],
    intro: [
      'West University Place, usually called West U, is a city of its own inside the Loop, next to Rice Village and Rice University. The housing is a mix of established homes and newer custom builds, and the kitchens we visit range from classic family kitchens to fully equipped built-in setups.',
      'We repair refrigerators, ice makers, washers, dryers, dishwashers, ovens, cooktops and ranges here, and we also cover neighboring Southside Place and Braeswood Place. 77005 sits at the edge of our standard distance, so your technician confirms the arrival window by phone.',
    ],
    tips: [
      'If your dishwasher or refrigerator is behind custom cabinet panels, tell us when you book so we plan extra time to access it safely.',
      'Families with heavy laundry loads wear out washer bearings and dryer belts. We can often tell you the cause in the first visit.',
      'For ice makers that stop producing ice, we check the water supply and filter before replacing parts.',
      'The $65 diagnostic is applied toward the repair.',
    ],
    faq: [
      ['Do you serve West University Place and Rice Village?', 'Yes. We serve ZIP 77005, which covers West U and the Rice Village area.'],
      ['Do you repair appliances behind cabinet panels?', 'Yes. Tell us when you book so we plan time to access the appliance without damaging the panel.'],
      ['Is West U in your standard service area?', '77005 sits at the edge of our standard distance, so we confirm timing by phone when you book.'],
      ['Do you quote before repairing?', 'Yes. You get a clear quote after the diagnostic and before any repair starts.'],
    ],
    nearby: ['/appliance-repair-bellaire/', '/appliance-repair-river-oaks/', '/appliance-repair-galleria-uptown/'],
  },

  '/appliance-repair-bellaire/': {
    name: 'Bellaire', short: 'Bellaire',
    zips: ['77401'],
    places: ['Bellaire Town Square', 'Bellaire Boulevard', 'Loop 610', 'Westpark'],
    intro: [
      'Bellaire is a small city inside the Loop with a long mix of mid-century homes, remodeled houses and newer builds. Because many older houses have been updated one room at a time, we often find a new refrigerator and dishwasher in a kitchen that still has older plumbing or electrical.',
      'We serve ZIP 77401 as part of our standard service area, so we can often get to Bellaire quickly. We repair refrigerators, ice makers, washers, dryers, dishwashers, ovens, cooktops and ranges, and we quote the repair before any work starts.',
    ],
    tips: [
      'Older Bellaire houses may have a washer drain that is slower than modern machines expect. If your washer will not drain, we check the standpipe as well as the pump.',
      'If an oven will not heat, we check the igniter or element and the control. Replacement is not always needed.',
      'We tell you when a repair costs more than it is worth. You decide.',
      'The $65 diagnostic is applied toward the repair.',
    ],
    faq: [
      ['Do you serve Bellaire, TX?', 'Yes. We serve ZIP 77401, which is in our standard service area.'],
      ['Do you repair washers that will not drain?', 'Yes. We check the pump, the hose and the drain connection and fix the cause.'],
      ['Do you repair ovens and cooktops in Bellaire?', 'Yes. We repair gas and electric ovens, cooktops and ranges.'],
      ['How is the diagnostic fee handled?', 'The $65 diagnostic is applied toward the cost of the repair.'],
    ],
    nearby: ['/appliance-repair-west-university-place/', '/appliance-repair-galleria-uptown/', '/appliance-repair-memorial/'],
  },

  '/appliance-repair-memorial/': {
    name: 'Memorial', short: 'Memorial',
    zips: ['77024', '77079', '77055'],
    places: ['Memorial City', 'Memorial Drive', 'Bunker Hill Village', 'Hunters Creek Village', 'Piney Point Village', 'Hedwig Village', 'Spring Valley Village', 'Hilshire Village'],
    intro: [
      'Memorial covers the Memorial Villages (Bunker Hill, Hunters Creek, Piney Point, Hedwig, Spring Valley and Hilshire) as well as the neighborhoods around Memorial City and Memorial Drive. Homes here are often larger, with full-size kitchens, double ovens, wine coolers and second refrigerators in the garage or pantry.',
      'Memorial is next to our base on the Katy Freeway, so it is one of the areas we reach fastest. We serve 77024, 77079 and 77055 as part of our standard service area, including addresses that the post office lists under Houston but sit inside the villages.',
    ],
    tips: [
      'Garage and pantry refrigerators work harder in Houston heat. If the second fridge is warm or the freezer is icing up, call early. A small fault is cheaper than a spoiled load.',
      'Large kitchens often have several appliances from one brand. We can diagnose all of them in one visit if you tell us when you book.',
      'Double ovens and large ranges have separate controls and heating elements for each oven, and we test each one.',
      'The $65 diagnostic is applied toward the repair.',
    ],
    faq: [
      ['Do you serve the Memorial Villages like Bunker Hill and Piney Point?', 'Yes. We serve Bunker Hill Village, Hunters Creek Village, Piney Point Village, Hedwig Village, Spring Valley Village and Hilshire Village.'],
      ['Which ZIP codes do you serve in Memorial?', 'We serve 77024, 77079 and 77055, all in our standard service area.'],
      ['My garage refrigerator is warm. Can you fix it?', 'Yes. We repair refrigerators, freezers and ice makers, including second refrigerators in garages and pantries.'],
      ['Can you repair several appliances in one visit?', 'Yes. Tell us what is wrong with each one when you book so we plan enough time.'],
    ],
    nearby: ['/appliance-repair-bunker-hill-village/', '/appliance-repair-hunters-creek-village/', '/appliance-repair-energy-corridor/', '/appliance-repair-galleria-uptown/'],
  },

  '/appliance-repair-katy/': {
    name: 'Katy', short: 'Katy',
    meta: 'Appliance repair in Katy, TX (77449, 77450, 77493, 77494). Washers, dryers, refrigerators, dishwashers, ovens, ice makers. $65 diagnostic applied to repair.',
    zips: ['77449', '77450', '77493', '77494'],
    places: ['Historic Downtown Katy', 'Avenue C', 'Cinco Ranch', 'Grand Lakes', 'Seven Meadows', 'Firethorne', 'Green Trails', 'Grayson Lakes', 'Pine Mill Ranch', 'Silver Ranch', 'Young Ranch', 'Katy Mills', 'Mason Road', 'Grand Parkway (99)', 'Katy Freeway (I-10)'],
    intro: [
      'Katy started as a railroad town surrounded by rice farms, and the old concrete rice dryers from the 1940s still stand near the historic downtown. Around that small town grew one of the busiest family suburbs in the Houston area: Cinco Ranch, Grand Lakes, Seven Meadows, Firethorne, Green Trails and many more. We know this area because we work in it, and Katy is where Houston Home Fix is at home.',
      'We serve Katy ZIP codes 77449, 77450, 77493 and 77494. These are in our extended service area, so when you call or send a request the technician confirms travel and the appointment window by phone. We repair refrigerators, ice makers, washers, dryers, dishwashers, ovens, cooktops and ranges.',
    ],
    story: [
      ['Newer homes, busy families, hard-working appliances', [
        'Most homes in Katy were built in the last 20 or 30 years, so the appliances we see are mostly everyday brands: Whirlpool, Maytag, Samsung, LG, GE and Frigidaire, with some KitchenAid and Bosch in newer kitchens. They are not old, but they work hard. Large families, kids, sports uniforms, pets and heavy bedding mean a washer in Katy often runs several loads a day.',
        'That is why many of our Katy calls are not about age at all. They are about wear on the parts that take the load: washer suspension and drain pumps, dryer heating elements and thermal fuses, dishwasher drain pumps and door latches, refrigerator fans and defrost systems.',
      ]],
      ['A real Katy repair: heavy blankets and a washer that would not stay balanced', [
        'A homeowner in Cinco Ranch and Grand Lakes area (ZIP 77494) had a Maytag top-load washer that was only 5 or 6 years old and kept going out of balance. The family washes heavy blankets often, and after the diagnostic we found worn suspension rods. We replaced all four with the original manufacturer kit. You can read the whole story, with the part number and the error codes from the manual, in our case: [Maytag washer suspension rods replacement in Katy](/maytag-washer-suspension-rods-replacement-mvw7232hw0-repair-houston/).',
      ]],
      ['Why locals call a local technician', [
        'Katy is large, and traffic on the Katy Freeway, the Grand Parkway and Mason Road can turn a short trip into a long one. A technician who lives and works in the area plans routes around it and gives you a realistic arrival window instead of an all-day wait.',
        'We work in the same neighborhoods your neighbors live in, and we see the same everyday brands again and again. You get the price after the diagnostic and before any work starts, and the $65 diagnostic is applied toward the repair.',
      ]],
    ],
    tips: [
      'A washer that shakes, bangs or stops mid-cycle with a heavy load is often a suspension or leveling problem. Wash heavy items like blankets separately and balance the load while you wait for us.',
      'If you live in a community with a gate or HOA rules, tell us the gate code and where the technician can park when you book.',
      'Garage refrigerators and freezers work harder in Texas summers. If yours warms up, keep the door closed and call us before the food spoils.',
      'Katy ZIP codes are in our extended area. Give us your address when you request service and we confirm the timing by phone.',
      'The $65 diagnostic is applied toward the repair.',
    ],
    faq: [
      ['Do you repair appliances in Katy, TX?', 'Yes. We serve Katy ZIP codes 77449, 77450, 77493 and 77494. The technician confirms travel and the appointment time by phone.'],
      ['Do you serve Cinco Ranch, Grand Lakes, Seven Meadows and Firethorne?', 'Yes. These neighborhoods are in Katy ZIP codes we serve. Tell us your subdivision when you book.'],
      ['My washer shakes and stops on heavy loads. What is wrong?', 'Often the suspension rods or the leveling. We diagnose it on site and replace worn suspension parts with original manufacturer parts when needed.'],
      ['How much does a repair cost in Katy?', 'The diagnostic is $65 and is applied toward the repair. After the diagnostic you get a clear quote before any work begins.'],
      ['Can you repair several appliances in one visit?', 'Yes. Tell us what is wrong with each one when you book so we plan enough time.'],
    ],
    nearby: ['/appliance-repair-energy-corridor/', '/appliance-repair-sugar-land/', '/appliance-repair-memorial/'],
  },

  '/appliance-repair-spring-branch/': {
    name: 'Spring Branch', short: 'Spring Branch',
    meta: 'Appliance repair in Spring Branch, Houston (77055, 77080, 77043). Local techs for washers, dryers, fridges, dishwashers and ovens. $65 diagnostic applied to the repair.',
    zips: ['77055', '77080', '77043'],
    places: ['Long Point Road', 'Gessner Road', 'Blalock Road', 'Campbell Road', 'Westview Drive', 'Hammerly Boulevard', 'Spring Branch Creek', 'Katy Freeway (I-10)', 'Beltway 8', 'Memorial City', 'Hedwig Village', 'Spring Valley Village', 'Bunker Hill Village'],
    intro: [
      'Spring Branch is one of the old neighborhoods on Houston\'s northwest side, where shady streets of 1950s and 1960s ranch homes sit right next to brand-new townhomes. Our office is on the Katy Freeway, close to Spring Branch, so when you look for appliance repair in Spring Branch you are calling a Texas neighbor, not a call center.',
      'We serve Spring Branch ZIP codes 77055, 77080 and 77043 as part of our standard service area. We repair refrigerators, ice makers, washers, dryers, dishwashers, ovens, cooktops and ranges, and the technician who answers is the one who comes to your door.',
    ],
    story: [
      ['Ranch homes and new townhomes: two kinds of calls', [
        'The older Spring Branch homes have had their kitchens and laundry rooms updated a piece at a time, so a 15 year old gas dryer can sit next to a new refrigerator. Gas ranges, gas dryers, vent lines and original laundry hookups are part of the job, and we check the whole setup rather than just the part that failed.',
        'The newer townhomes are tight. Stacked washer and dryer units in a closet, slim access panels and narrow stairs mean we plan the visit and bring the right tools. Washer repair in Spring Branch townhomes is often a drain pump, a door lock or a leveling problem, and we explain what we find before any work starts.',
      ]],
      ['A recent Spring Branch repair: KitchenAid dishwasher in 77080', [
        'A homeowner in 77080 had a KitchenAid dishwasher that would not drain. We came the same day, found a failed drain pump and replaced it on the first visit, so the family had a working dishwasher for the weekend. Read the whole story, with the model and part number, here: [KitchenAid dishwasher not draining, drain pump replacement](/kitchenaid-dishwasher-not-draining-drain-pump-replacement-kdtm354dss5-repair-77080/).',
      ]],
      ['Local, Texas-built service', [
        'Texas summers are hard on appliances. Refrigerators work overtime, dryer vents collect lint and washers run all week for big families. We work this neighborhood every week, so we know the common problems and the honest answer to the question every customer asks: is it worth fixing?',
        'You get the price after the diagnostic and before any work begins, and the $65 diagnostic is applied toward the repair. See our [refrigerator repair](/fridge-repair/), [washer repair](/washer-repair/) and [dryer repair](/dryer-repair/) pages for typical problems and costs.',
      ]],
    ],
    tips: [
      'In a townhome with a stacked washer and dryer, tell us when you book. We plan the visit and bring the right parts for the model.',
      'A dryer that takes two cycles to dry is often a clogged vent rather than a failed heater. Cleaning the lint screen and checking the vent hose is a good first step.',
      'If a refrigerator is warm but the freezer is cold, keep the doors closed and call us before the food spoils.',
      'Have the model number ready, the label is usually inside the door or on the back.',
      'The $65 diagnostic is applied toward the repair.',
    ],
    faq: [
      ['Do you offer appliance repair in Spring Branch?', 'Yes. We serve Spring Branch ZIP codes 77055, 77080 and 77043 and repair all major appliance brands.'],
      ['Do you repair washers and dryers in Spring Branch townhomes?', 'Yes. We work on stacked and side-by-side units. Tell us the model and where it is installed when you book.'],
      ['How fast can you get to Spring Branch?', 'Spring Branch is close to our office on the Katy Freeway. Call or send a request and we confirm the earliest slot.'],
      ['Do you do refrigerator repair in Spring Branch?', 'Yes. We repair refrigerators, freezers and ice makers, including premium built-in brands.'],
      ['How much does appliance repair cost in Spring Branch?', 'The diagnostic is $65 and is applied toward the repair. After the diagnostic you get a clear quote before any work begins.'],
    ],
    nearby: ['/appliance-repair-memorial/', '/appliance-repair-bunker-hill-village/', '/appliance-repair-energy-corridor/', '/appliance-repair-hunters-creek-village/'],
  },

  '/appliance-repair-sugar-land/': {
    name: 'Sugar Land', short: 'Sugar Land',
    meta: 'Refrigerator, washer, dryer, dishwasher and oven repair in Sugar Land, TX (77478, 77479, 77498). Local Texas technician, quote before work, $65 diagnostic applied to repair.',
    zips: ['77478', '77479', '77498'],
    places: ['Sugar Land Town Square', 'First Colony', 'Sugar Creek', 'Telfair', 'Sweetwater', 'New Territory', 'Greatwood', 'Lake Pointe', 'Highway 6', 'Southwest Freeway (US-59)'],
    intro: [
      'Sugar Land grew up around sugar cane and the Imperial Sugar refinery, and today it is one of the largest and best-kept suburbs in the Houston area, with big family homes in First Colony, Sweetwater, New Territory and Greatwood. If you need refrigerator repair in Sugar Land, a washer that quit mid-cycle or an oven that will not heat, we make the drive down US-59 and fix it right.',
      'We serve Sugar Land ZIP codes 77478, 77479 and 77498. Sugar Land is in our extended service area, so when you call or send a request the technician confirms travel and your appointment window by phone. We repair refrigerators, ice makers, washers, dryers, dishwashers, ovens, cooktops and ranges.',
    ],
    story: [
      ['Big kitchens, premium appliances', [
        'Sugar Land homes tend to have large kitchens: French-door refrigerators with ice and water dispensers, double wall ovens, gas cooktops and wine coolers, and many owners chose premium brands. We repair [Sub-Zero](/sub-zero-appliance-repair/), [Thermador](/thermador-appliance-repair/), [Wolf](/wolf-appliance-repair/) and [KitchenAid](/kitchenaid-appliance-repair/), along with everyday brands such as [Samsung](/samsung-appliance-repair/), [LG](/lg-appliance-repair/), [Whirlpool](/whirlpool-appliance-repair/) and [GE](/ge-appliance-repair/).',
        'Premium parts cost more, so we always diagnose first, tell you what is wrong and quote before any work starts. If a repair does not make sense, we say so.',
      ]],
      ['Refrigerator repair in Sugar Land: heat, ice and water', [
        'Texas heat makes refrigerators work hard. The calls we see most are a warm fridge with a cold freezer, an ice maker that stopped, a water dispenser that drips, and a fan that has started to roar. Many of these come down to a fan motor, a defrost part, a water valve or a clogged line, not a dead compressor.',
        'See our [refrigerator repair](/fridge-repair/) and [ice maker repair](/ice-maker-repair/) pages for what to check first.',
      ]],
      ['Honest about the drive', [
        'Sugar Land is farther from our office on the Katy Freeway than most of our service area, so we plan your visit and give you a realistic arrival window instead of leaving you waiting all day. The $65 diagnostic is applied toward the repair, and you approve the price before we start.',
      ]],
    ],
    tips: [
      'If your refrigerator is warm but the freezer is cold, keep the doors closed and call us before the food spoils.',
      'A washer that stops mid-cycle with an error code is often a drain or door-lock issue. Write down the code before you power it off.',
      'If you live in a gated community, give us the gate code and visitor instructions when you book.',
      'Have the model number ready, the label is usually inside the door or on the back.',
      'The $65 diagnostic is applied toward the repair.',
    ],
    faq: [
      ['Do you offer appliance repair in Sugar Land, TX?', 'Yes. We serve Sugar Land ZIP codes 77478, 77479 and 77498. The technician confirms travel and the appointment time by phone.'],
      ['Do you do refrigerator repair in Sugar Land?', 'Yes. We repair refrigerators, freezers and ice makers, including premium built-in brands like Sub-Zero.'],
      ['Do you serve First Colony, Sweetwater, New Territory and Greatwood?', 'Yes. These neighborhoods are in the Sugar Land ZIP codes we serve. Tell us your address when you book.'],
      ['Can you repair my washer or dryer in Sugar Land?', 'Yes. We repair washers and dryers of all major brands and explain the cost before any work starts.'],
      ['How much does a repair cost in Sugar Land?', 'The diagnostic is $65 and is applied toward the repair. After the diagnostic you get a clear quote before any work begins.'],
    ],
    nearby: ['/appliance-repair-katy/', '/appliance-repair-bellaire/', '/appliance-repair-west-university-place/'],
  },

  '/appliance-repair-energy-corridor/': {
    name: 'Energy Corridor', short: 'the Energy Corridor',
    zips: ['77077', '77079', '77084'],
    places: ['Katy Freeway (I-10)', 'Eldridge Parkway', 'Beltway 8', 'George Bush Park', 'Addicks Reservoir', 'Briar Forest'],
    intro: [
      'The Energy Corridor runs along the Katy Freeway on Houston\'s west side, with homes, townhomes and apartment communities near George Bush Park and Addicks Reservoir. Many people here work long days at nearby offices, so we try to make scheduling easy and tell you the arrival window in advance.',
      'This is our home territory: our shop is on the Katy Freeway, so we can often reach the Energy Corridor quickly. We serve 77077, 77079 and 77084 as part of our standard service area and repair refrigerators, ice makers, washers, dryers, dishwashers, ovens, cooktops and ranges.',
    ],
    tips: [
      'If you work in an office nearby, tell us when you will be home or at the door so the technician can match the visit to your schedule.',
      'In townhomes and apartments, tell us the unit and any parking or gate code when you book.',
      'A washer that shakes or walks across the floor is often a leveling or suspension problem rather than a failed motor. We check it before quoting a part.',
      'The $65 diagnostic is applied toward the repair.',
    ],
    faq: [
      ['Do you serve the Energy Corridor and Briar Forest?', 'Yes. We serve ZIP codes 77077, 77079 and 77084, all in our standard service area.'],
      ['How quickly can you get to the Energy Corridor?', 'It is close to our base on the Katy Freeway. Call or send a request and we confirm the earliest slot.'],
      ['Do you repair appliances in apartments and townhomes here?', 'Yes. Tell us the unit and any access rules when you book.'],
      ['Do you give a quote before repairing?', 'Yes. You get a clear quote after the diagnostic and before any work starts.'],
    ],
    nearby: ['/appliance-repair-memorial/', '/appliance-repair-katy/', '/appliance-repair-spring-branch/', '/appliance-repair-galleria-uptown/', '/appliance-repair-bellaire/'],
  },

  '/appliance-repair-bunker-hill-village/': {
    name: 'Bunker Hill Village', short: 'Bunker Hill Village',
    meta: 'Appliance repair in Bunker Hill Village, TX (77024). Sub-Zero 500 series, Viking, Dacor, Thermador, KitchenAid, JennAir, LG, Samsung. $65 diagnostic applied to repair.',
    zips: ['77024'],
    places: ['Bunker Hill Road', 'Taylorcrest Road', 'Knipp Road', 'Blalock Road', 'Gessner Road', 'Memorial Drive', 'Hedwig Village', 'Piney Point Village', 'Hunters Creek Village'],
    intro: [
      'Bunker Hill Village is one of the established Memorial Villages, a quiet, tree-covered community where many homes have stood for decades and have been renovated more than once. Kitchens here are rarely all one age. A newer remodel can sit next to a refrigerator that was installed before the last owner bought the house, and that mix is exactly what we see on our service calls.',
      'We serve Bunker Hill Village in ZIP 77024 as part of our standard service area, a short drive from our base on the Katy Freeway. If your home has older premium appliances, we will tell you honestly whether a repair makes sense before you spend money on it.',
    ],
    story: [
      ['Older homes, older appliances, and why that matters', [
        'In an established neighborhood like Bunker Hill Village, appliances often outlive several kitchen remodels. Owners keep what still works, and that is a good instinct, because a well-built premium appliance can be repaired again and again. The catch is that a 25 or 30 year old machine fails differently from a new one. Parts have been revised or replaced by newer versions, wiring and seals are aged, and the cheapest fix is not always the right one.',
        'Our technicians check the whole appliance, not just the one symptom, and explain what they find. You get the price before work begins, and if a repair is not worth it we say so.',
      ]],
      ['Sub-Zero 500 series refrigerators that are still running', [
        'We have repaired Sub-Zero 500 series refrigerators in this part of Houston that are more than 30 years old. These units were built to last, and many of them still keep food cold every day. When one stops cooling, the cause is often a fan, a defrost component, a control or a door gasket rather than the end of the machine. Sealed system problems cost more and we explain them plainly.',
        'Our [Sub-Zero repair](/sub-zero-appliance-repair/) page covers common faults and typical costs, and we repair built-in, integrated and undercounter models.',
      ]],
      ['Viking, Dacor and Thermador in the kitchen', [
        'Pro-style cooking was popular in these homes long before it became a trend, so we regularly work on [Viking](/viking-appliance-repair/) ranges and ovens, [Dacor](/dacor-appliance-repair/) range hoods and ranges, and [Thermador](/thermador-appliance-repair/) cooking appliances. Typical calls are igniters and burners that will not light, ovens that do not hold temperature, control boards and range hood motors or blowers that have gone loud or quit.',
      ]],
      ['KitchenAid and JennAir', [
        '[KitchenAid](/kitchenaid-appliance-repair/) dishwashers and ovens and [JennAir](/jenn-air-appliance-repair/) refrigerators, dishwashers and wall ovens are common here. They are solid appliances, but years of use show up as drain problems, worn pumps, leaks, failed door latches, bad sensors and oven control faults. Most of these are fixed in one visit when the technician has the right part.',
      ]],
      ['Everyday brands in the laundry room and garage', [
        'Not everything in the house is premium. The washer, dryer and the second refrigerator are usually more recent [LG](/lg-appliance-repair/), [Samsung](/samsung-appliance-repair/), [Maytag](/maytag-appliance-repair/) or [Whirlpool](/whirlpool-appliance-repair/) models, and we repair those too. Common calls are a [washer that will not drain](/washer-repair/), a [dryer that does not heat](/dryer-repair/), a leaking dishwasher or a garage refrigerator that is warm on a hot Houston afternoon.',
      ]],
    ],
    tips: [
      'Have the model and serial number ready if you can. On a 500 series Sub-Zero they are usually on the inside wall of the fresh food compartment, and a photo helps us bring the right parts.',
      'If your Sub-Zero is old and still cooling but running constantly, call before it stops. A small fault is much cheaper than a spoiled refrigerator full of food.',
      'Range hoods are easy to forget. A loud or weak hood is often a motor or blower that can be replaced, not a whole new hood.',
      'Tell us about every appliance with a problem when you book, and we plan enough time to look at all of them in one visit.',
      'The $65 diagnostic is applied toward the repair.',
    ],
    faq: [
      ['Do you repair Sub-Zero 500 series refrigerators in Bunker Hill Village?', 'Yes. We repair older Sub-Zero 500 series refrigerators, including units that are more than 30 years old. We check the parts situation and tell you honestly whether repair is the right choice.'],
      ['Which ZIP code do you serve in Bunker Hill Village?', 'We serve ZIP 77024, which is in our standard service area.'],
      ['Can you repair a Dacor range hood or a Viking range?', 'Yes. We repair Dacor hoods and ranges, Viking ranges and ovens, and Thermador cooking appliances.'],
      ['Do you also repair regular brands like LG, Samsung, Maytag and Whirlpool?', 'Yes. We repair all major brands, premium and everyday, and we can look at several appliances in one visit.'],
      ['How does the diagnostic fee work?', 'The $65 diagnostic is applied toward the cost of the repair if you go ahead, and you get a clear quote before any work begins.'],
    ],
    nearby: ['/appliance-repair-hunters-creek-village/', '/appliance-repair-memorial/', '/appliance-repair-energy-corridor/'],
  },

  '/appliance-repair-hunters-creek-village/': {
    name: 'Hunters Creek Village', short: 'Hunters Creek Village',
    meta: 'Appliance repair in Hunters Creek Village, TX (77024). Viking, Dacor, Thermador, JennAir, Sub-Zero 500, KitchenAid, LG, Samsung. $65 diagnostic applied to repair.',
    zips: ['77024'],
    places: ['Memorial Drive', 'Memorial City', 'The Memorial Villages', 'Bunker Hill Village', 'Piney Point Village', 'Hedwig Village'],
    intro: [
      'Hunters Creek Village sits in the heart of the Memorial Villages, with wide lots, mature trees and a lot of homes that have been updated room by room over the years. People here tend to invest in the kitchen, so we spend a lot of time around pro-style ranges, big range hoods, built-in refrigerators and wall ovens.',
      'We serve Hunters Creek Village in ZIP 77024 as a standard part of our service area. Our technicians are used to homes with several appliances from the same premium brand, and we can often diagnose all of them in a single visit.',
    ],
    story: [
      ['Pro-style cooking: Viking, Dacor and Thermador', [
        'The most common calls from Hunters Creek Village are about cooking appliances. We repair [Viking](/viking-appliance-repair/) ranges, cooktops and wall ovens, [Dacor](/dacor-appliance-repair/) ranges and range hoods, and [Thermador](/thermador-appliance-repair/) ranges, cooktops and ovens. The usual suspects are burners that click but do not light, igniters, oven temperature sensors, convection fans, control boards and hood blowers that rattle or lose suction.',
        'Large cooking appliances are heavy and tightly installed. Our technicians protect your floors, test every burner and oven cavity, and show you what failed before replacing it.',
      ]],
      ['JennAir refrigerators, dishwashers and ovens', [
        '[JennAir](/jenn-air-appliance-repair/) is everywhere in these kitchens. We regularly repair JennAir built-in refrigerators, panel-ready dishwashers and wall ovens. Typical problems are a refrigerator that warms up, ice makers and water filters that leak, dishwashers that stop draining or will not start, and ovens that show an error or fail to reach temperature.',
      ]],
      ['Sub-Zero 500 series: 30 years and still going', [
        'Some of the refrigerators in the Memorial Villages are older [Sub-Zero](/sub-zero-appliance-repair/) 500 series units, more than 30 years old. They have earned their reputation. When one fails we look at the cause first, because the fix is often a fan, a control or a defrost part and not the end of the unit. If a sealed system repair would cost more than the refrigerator is worth to you, we tell you that too, so you can decide with real numbers.',
      ]],
      ['KitchenAid and the rest of the kitchen', [
        '[KitchenAid](/kitchenaid-appliance-repair/) refrigerators, dishwashers and ovens are a regular on our schedule here, along with the second refrigerator in the pantry or garage. These work hard in a big household and need attention when the ice maker stops or the dishwasher leaves water behind.',
      ]],
      ['Newer everyday appliances', [
        'Behind the premium kitchen there is usually a newer laundry room. [LG](/lg-appliance-repair/) and [Samsung](/samsung-appliance-repair/) front-load washers and dryers, [Maytag](/maytag-appliance-repair/) and [Whirlpool](/whirlpool-appliance-repair/) appliances all show up on our calls. We fix [washers](/washer-repair/), [dryers](/dryer-repair/) and [dishwashers](/dishwasher-repair/) of these brands, with original parts and a warranty on the repair.',
      ]],
    ],
    tips: [
      'If you have a pro-style range, tell us the exact model when you book. Gas, dual-fuel and electric versions use different parts.',
      'A range hood that is loud or does not pull smoke is often a blower or motor problem. It is usually cheaper to repair than to replace.',
      'For a panel-ready JennAir or built-in refrigerator, have the cabinet doors and nearby drawers clear so the technician can work without moving your cabinetry.',
      'If one brand has several things going wrong, we can look at all the appliances in the same visit. Just mention them when you call.',
      'The $65 diagnostic is applied toward the repair.',
    ],
    faq: [
      ['Do you repair Viking, Dacor and Thermador in Hunters Creek Village?', 'Yes. We repair Viking, Dacor and Thermador ranges, cooktops, ovens and range hoods.'],
      ['Do you work on JennAir refrigerators and dishwashers?', 'Yes. We repair JennAir refrigerators, dishwashers, wall ovens and cooktops.'],
      ['Can you fix an old Sub-Zero 500 series refrigerator?', 'Often yes. Many 500 series units are more than 30 years old and still worth repairing. We diagnose first and tell you honestly if repair is not the best choice.'],
      ['What ZIP code do you serve in Hunters Creek Village?', 'We serve ZIP 77024, which is in our standard service area.'],
      ['Do you also repair LG, Samsung, Maytag and Whirlpool?', 'Yes. We repair all major brands, premium and everyday.'],
    ],
    nearby: ['/appliance-repair-bunker-hill-village/', '/appliance-repair-memorial/', '/appliance-repair-galleria-uptown/'],
  },
};

// Status of each ZIP in the table (served standard / extended) for display.
export function zipStatus(zip) {
  const r = checkZip(zip);
  return { zip, served: r.status === 'served', far: !!r.far };
}

export const SERVICE_LINKS = [
  ['/fridge-repair/', 'Refrigerator repair'], ['/washer-repair/', 'Washer repair'], ['/dryer-repair/', 'Dryer repair'], ['/dishwasher-repair/', 'Dishwasher repair'],
  ['/oven-repair/', 'Oven repair'], ['/cooktop-repair/', 'Cooktop repair'], ['/range-stove-repair/', 'Range and stove repair'], ['/ice-maker-repair/', 'Ice maker repair'],
];
