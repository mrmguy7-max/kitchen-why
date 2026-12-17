const HT="https://www.americastestkitchen.com/how-tos/", SE="https://www.seriouseats.com/";
Object.assign(SOURCES,{
 sauceGuide:["University of Illinois Extension · Thin, medium and thick sauce, p. 78","https://extension.illinois.edu/sites/default/files/4h_cooking_201_book.pdf#page=78"],
 roux:["America’s Test Kitchen · Milk temperature and lumps",HT+"8689-does-milk-temperature-matter-when-making-a-white-sauce-or-bechamel"],
 color:["America’s Test Kitchen · How roux color affects thickness",HT+"8230"],
 rescue:["America’s Test Kitchen · Three routes to a thicker sauce",HT+"11922-three-ways-to-thicken-sauce-cornstarch-roux-beurre-manie"],
 sauces:["Institute of Culinary Education · Sauce families","https://www.ice.edu/node/606"],
 sour:["America’s Test Kitchen · Why cultured dairy curdles",HT+"6302-cutting-out-curdling-in-cultured-dairy"],
 strog:["America’s Test Kitchen · Tempering sour cream in stroganoff","https://www.americastestkitchen.com/recipes/130-classic-beef-stroganoff"],
 yeast:["King Arthur · Yeast and sweet dough",KA+"blog/2023/05/10/guide-to-baking-with-yeast"],
 pane:["King Arthur · When the windowpane test matters",KA+"blog/2022/10/14/what-is-the-windowpane-test-for-bread-dough"],
 tender:["King Arthur · Tangzhong in soft rolls",KA+"blog/2018/03/26/introduction-to-tangzhong"],
 starter:["King Arthur · Sourdough questions",KA+"learn/guides/sourdough/faq"],
 cutlet:["America’s Test Kitchen · A better breaded cutlet",HT+"8970-test-kitchen-tips-for-any-breaded-meat-cutlet"],
 cookiepan:["King Arthur · Checking cookie spread",KA+"blog/2022/12/01/keep-cookies-from-spreading"],
 lime:["King Arthur · Baked Key lime pie",KA+"recipes/classic-key-lime-pie-recipe"],
 apple:["King Arthur · Pre-cooked apple filling",KA+"recipes/apple-pie-with-make-ahead-filling-recipe"],
 naan:["King Arthur · Making naan on a griddle",KA+"recipes/naan-recipe"],
 pasta:["Serious Eats · Getting sauce to cling",SE+"the-right-way-to-sauce-pasta"],
 pasta2:["Serious Eats · Gluten in noodles and bread",SE+"what-is-gluten-free-bread-dough-pasta"],
 stew:["Serious Eats · Why even a stew can overcook",SE+"science-of-stew-why-long-cooking-is-bad-idea-overcook-beef"],
 cuts:["Serious Eats · Choosing a braising cut",SE+"best-cut-beef-stew-braise"]
});
lesson("roux",3,"pot","Why is my white sauce still thin?",
"Two spoonfuls of flour can give you a silky sauce or a watery one. Count the liquid, then look at the heat.",
"Cooking flour in butter makes a roux. The fat separates flour particles so the first splash of milk won’t glue them together into dry-centered lumps. Now starch has access to water. With heat, granules swell and some starch escapes into the liquid; the mixture resists flowing. This is gelatinization. Brown the roux deeply and you trade some thickening power for toasted flavor.",
"For a medium béchamel, try 2 level tablespoons each of butter and all-purpose flour per US cup of milk. Cook the paste gently until it loses its raw smell but stays pale. Whisk in cool milk in small additions, smoothing each one. Bring the base to a gentle simmer, stirring into the corners, and let the flour cook through. Evaluate a spoonful at serving temperature. Too thick? Whisk in warm milk a splash at a time.",
"Cook one small batch. Ladle half into a second pan and stir in 2 extra tablespoons of milk. Keep both covered off heat for the same time to limit evaporation. Compare the trails left on a spoon at the same serving temperature. In chicken divan, returning wet broccoli to the pan can do much the same thing.",
"Your pale roux sauce is thin. The flour ratio is right, but the milk has barely warmed. What comes first?",
["Add more butter","Heat gently and stir through a simmer","Shake dry flour into the pan"],1,
"Starch needs both water and enough heat. If the sauce stays thin after cooking, check for uncounted stock or vegetable liquid. Reduce a little if salt permits, or whisk in small bits of a separately kneaded butter-flour paste and simmer to cook it through. Never taste raw flour.",
"sauceGuide roux color rescue sauces flour","roux","béchamel bechamel velouté chicken à la king divan stroganoff white sauce thickness roux gravy");
const CASES=[];
function study(id,art,title,question,principle,tests,trial,topic,refs,tool=""){
 CASES.push({id,art,title,question,principle,tests,trial,topic,refs:refs.split(" "),tool})
}
study("rolls","bread","Dinner rolls","Dense, flat or dry by morning?",
"A roll needs a gas supply, a stretchy net to hold it and enough moisture left after baking. Look for the first point where this batch departed from your good ones. A tight crumb alone can’t tell you which part failed.",
[["Barely rose in the bowl","Mark the starting height in a straight-sided container. Note dough temperature and time. Cooler dough rises more slowly. In a sweet dough, dissolved sugar also competes with yeast for water. Check yeast freshness before adding more; a yeast selected for sweet dough can help with consistently high-sugar formulas."],
["Rises well, then spreads","Before shaping, rest and gently stretch a small piece. If it shreds instead of thinning to a translucent film, evaluate mixing and flour strength. If it held tension until the final proof, then deflated at a touch, investigate overproofing instead. A long ferment can build strength without vigorous mixing."],
["Splits at the side in the oven","If a lightly pressed roll snapped straight back and felt dense before baking, allow more final proof next time. If the dough felt airy but only the seam opened, check that it was sealed and placed underneath."],
["Soft out of the oven, dry tomorrow","Weigh the flour, check for an overlong bake and seal completely cooled rolls airtight. Already doing that? Compare a tested tangzhong formula. Cooking a small portion of flour with liquid before mixing lets swollen starch hold extra water. Adding a paste on top of your existing formula changes the math."]],
"Divide a batch into equal portions and shape with equal tension. Bake two small identical pans at different proof stages. Keep the second covered, photograph its rise, and compare height and crumb after cooling. Record the dough temperature, not just minutes.","proof","yeast proof pane tender flour","dough");
study("cream-sauces","pot","Chicken à la king & divan","Why was it just right before the vegetables?",
"Béchamel uses milk. A stock-based white sauce thickened with a pale roux is a velouté. A mix of milk and stock brings both richness and savor, but both count toward total liquid.",
[["Thin before the add-ins","Bring the plain base to a gentle simmer while stirring. If still thin, count all the liquid. Four tablespoons of flour for 2 cups of milk is a medium starting ratio. Add a cup of stock and it drops from 2 to 1⅓ tablespoons per cup."],
["Thin only after assembly","Mushrooms release liquid as they cook. Let their juices reduce separately, or count them toward the liquid. Drain cooked broccoli well before folding it into divan. Remember that a sauce tightens on cooling."],
["Gluey after baking","A second heating can drive off more water. Save some stock to loosen the base before assembly and compare the same spoonful hot and warm. If the sauce still tightens too far, start one step thinner."]],
"Measure one cup of milk and one cup of stock. Use the lab to predict how much flour you need for two cups total. Then simulate an extra half cup of vegetable liquid without changing the flour.","roux","sauceGuide sauces rescue roux","roux");
study("stroganoff","bowl","Beef stroganoff","Lumps of flour or curds of cream?",
"A sauce can lose its smoothness twice, for different reasons. The moment it changed tells you more than its final color.",
[["Lumps formed with the first stock","Liquid can gel the outside of a clump before it reaches the middle. Whisk the first additions thoroughly. Strain stubborn lumps and finish cooking the base."],
["Fine flecks after sour cream","Cultured dairy is acidic. Strong heat encourages its proteins to gather into curds. Finish the underlying sauce first. Off heat, whisk a little hot sauce into the sour cream before folding it back. Don’t bring the finished sauce back to a hard boil."]],
"Try crème fraîche for a richer, more heat-tolerant finish if its milder tang suits the dish. Compare warmed spoonfuls before changing the whole pan.","roux","sour strog roux","roux");
study("pasta","bowl","Fresh pasta & spaghetti","Why does the dough fight back and the sauce slide off?",
"The pasta sheet needs a network strong enough to stretch but relaxed enough to roll. At the stove, water from the pot can help the sauce cling because it carries loose starch.",
[["Sheet springs back","Cover and rest it before another pass. Springing back signals tension in a connected gluten network. Ragged, dry edges that persist after resting suggest uneven hydration instead. Don’t bury a dry dough in more bench flour."],
["Sauce puddles or beads","A thin watery pool may need reduction. A separate slick of oil needs a water phase and agitation. Finish firm spaghetti in the sauce, adding small splashes of starchy cooking water and tossing vigorously. Taste before salting; the water and the reduction both count."],
["Glossy in the pan, stiff at the table","Pasta absorbs sauce and the starch-rich mixture thickens as it cools. Stop a little looser than the final consistency and serve promptly. Delicate fresh noodles need a shorter finish than sturdy dried spaghetti."]],
"Divide equally cooked spaghetti. Spoon sauce onto half. Toss the rest with the same quantity of sauce in the pan, adding a little cooking water. Compare coating immediately and two minutes later.","gluten","pasta pasta2 gluten flour");
study("cutlets","pan","Fried cutlets & chicken parm","Crust falling off or just going soft?",
"Flour catches surface moisture, egg sticks to the flour, and crumbs cling to egg. A lost layer and a damp layer happen at different stages.",
[["Breaded shell peels off","Pat the cutlet dry without rinsing it. Dust lightly, shake off excess flour, drain the egg, then press on crumbs. Give the coating about five minutes to settle in the refrigerator. Keep raw-chicken tools separate and discard leftover dredge."],
["Crust stays on but steams","Avoid crowding, let the oil recover between batches and drain on a rack. For chicken parm, spoon sauce down the middle just before finishing so the shoulders stay crisp. Check the thickest part from the side: chicken needs 165°F / 74°C." ]],
"Compare two safely cooked cutlets. Sauce one just before serving and the other a few minutes earlier. Listen to the first cut through each crust.","probe","cutlet food probe","safety");
study("tacos","pan","Chicken tacos","Why are the cubes pale, then suddenly dry?",
"While liquid pools, the surface is busy boiling off water. By the time a crowded skillet dries out, the centers of small pieces may already be cooked.",
[["Pale with liquid in the pan","Drain wet marinade and discard it. Pat the chicken dry, cook in smaller batches and leave gaps. Reserve fresh lime juice or salsa for serving rather than flooding the skillet."],
["Dark spices but dry centers","A sugary seasoning can brown before you know what the meat is doing. Cut evenly, separate notably smaller pieces and check several of the largest pieces from the side with a thin thermometer. All poultry must reach 165°F / 74°C."]],
"Cook the same total amount in two less-crowded batches. Notice how long a wet hiss lasts before you hear a sharper frying sound. Use the thermometer for doneness.","probe","probe food brown","safety");
study("roast","pot","Beef stew & pot roast","Can meat get drier under liquid?",
"Yes. As muscles heat, they squeeze out water. Meanwhile collagen in connective tissue gradually softens into gelatin. Tenderness peaks when enough connective tissue yields but individual fibers still feel juicy.",
[["Chunks resist a fork","After the safe minimum, test a collagen-rich piece of chuck for tenderness. If connective bands still resist, continue gently and check again. A hard rolling boil is no shortcut."],
["Falls apart but feels stringy","More time cannot put moisture back in the fibers. Serve with the braising liquid and check earlier next time. Lean cuts have little connective tissue to reward hours of cooking."]],
"Keep a log of fork resistance and juiciness at successive checks using similar-size chunks. Note where tenderness stops improving. A whole roast won’t follow the same clock as cubes.","fond","stew cuts food","safety");
study("sourdough","bread","Sourdough","Is the starter slow or did the dough go too far?",
"A starter’s bubbles show activity. A rise tells you the mixture trapped gas as well. Feed ratio, flour and temperature change the timing, so a single clock reading can be deceptive.",
[["Bubbles, little lift from the start","Use a marked container. Compare how far the starter typically rises after equal feeds at the same temperature. A loose mixture can let gas escape. Wait for a reliable rise before asking it to lift a loaf on its own."],
["Rose, then weakened","Look for a tide line at the side or a fallen top. A starter well past peak and a long-fermented dough losing strength are different clocks. Record both the feed time and the bulk rise, then shorten the stage that overshot."]],
"Count the starter in the formula: 100 g of equal-weight flour-and-water starter contributes 50 g each. With 450 g fresh flour and 300 g water the final hydration is 350 ÷ 500 = 70%, not 300 ÷ 450.","ratio","starter hydration proof flour","dough");
study("naan","bread","Skillet naan","Brown spots before bubbles?",
"A pliable, hydrated dough can inflate when gas and steam expand in the hot skillet. The surface still needs time to set before it scorches.",
[["Dark marks, heavy center","Roll to an even thickness, let tight dough relax and reduce the heat slightly if the outside scorches before bubbles form. Brush off excess bench flour; burnt dust looks like browning."],
["Pale and stiff","A skillet that has not recovered can leave the bread drying out before it blisters. Use a thoroughly heated cast-iron pan and allow recovery between pieces. Do not empty-preheat a nonstick skillet for this."]],
"Use equal-weight dough balls. Roll one a little thinner than the other, keep skillet heat steady and compare bubble pattern and flexibility once both are cooked through.","skillet","naan nonstick gluten");
study("chips","cake","Chocolate chip cookies","Did chilling help the dough or the pan?",
"Chilling firms fat and buys time before spreading. Waiting also gives flour time to hydrate. A cold dough on a hot sheet loses one of those advantages immediately.",
[["First tray fine, second tray flat","Check whether you reloaded a warm sheet or the remaining portions sat by the oven. Hold the dough cool and reuse a fully cooled sheet with the same liner."],
["Every tray spreads","Weigh flour and sugar. Check whether the fat was glossy or melted before creaming. Less friction on a greased sheet and less structure in a low-flour dough can both widen the result."]],
"Bake equal portions from one batch side by side on the same cool pan, some refrigerated and some at room temperature. Record diameter and edge height after cooling.","cookie","cookiepan spread butter flour");
study("muffins","cake","Cupcakes & coffee-cake muffins","Why a tight crumb here and a sunken cap there?",
"A creamed cupcake gets some air before flour touches the bowl. In a stirred muffin, vigorous mixing after hydration can build an elastic network that channels expanding gas into tunnels.",
[["Tunnels and peaked tops","Check for dry leavener pockets, tough crumb and overmixing before changing the oven. Combine dry ingredients thoroughly, then fold wet and dry only until no flour pockets remain."],
["Centers sink under streusel","Compare the crumb under the topping with the edge. An unset center can collapse as gas cools. Check your fill weight, oven temperature and leavener. A heavy, wet topping adds load to that center."]],
"Fill six cups with equal batter weights. Use the regular streusel on three and half as much on the rest. Alternate positions in the tin, bake through and compare the cut centers.","cake","cake fallen gluten butter flour","fix");
study("pies","cake","Key lime & Dutch apple pie","Why can’t you use the same test for both fillings?",
"Lime acid thickens sweetened condensed milk by changing the interactions between its proteins. In a baked yolk recipe, heat also sets egg proteins. Apple pie must instead manage fruit juices, softening fruit and the behavior of its added starch.",
[["Lime looked thick before baking","Acid-induced thickness is not a safety test. Use a tested baked filling and check for 160°F / 71°C at the center for an egg dish. Cool and refrigerate before slicing. Overheating a delicate filling can leave grainy curds."],
["Dutch apple topping browned, filling ran","A browned crumb topping tells you little about starch in the center. Follow the recipe’s filling cues and let it cool before cutting. In a pre-cooked filling, apples release juice and shrink before the crust goes in, allowing a clearer check on thickness."]],
"Compare a spoonful of fully cooked apple filling hot and cooled. Note how a syrup that appears loose in the pan can hold its shape after cooling. Avoid adding extra starch solely on the hot reading.","egg","lime apple egg food starch2","safety");

