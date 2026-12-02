import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `FIVE-POUND BANANA CAKE
1lb/454g each: flour, butter, sugar (½ white ½ brown), eggs (8–9), very ripe bananas, peeled (~4); +2tsp baking powder, 1tsp salt, 2tsp vanilla, 1tsp cinnamon. Butter+eggs out 1h ahead.
1. Oven 350°F/175°C; line two 9×5in loaf pans, paper handles.
2. Beat butter+sugars 3–4min, pale+fluffy; beat in eggs one by one + vanilla.
3. Mash bananas coarsely, lumps left; fold flour, baking powder, salt, cinnamon in 3 goes, alternating banana; stop at no streaks.
4. Split into pans. Bake 55–65min: done: skewer shows moist crumbs, top springs back, centre 200–205°F/93–96°C.
5. Cool 15min, lift out, slice warm: golden crust, plush caramel crumb, deep banana perfume.
Variations: (1) fold in 150g toasted walnuts + 100g dark chocolate; (2) cinnamon-sugar swirl + maple glaze.
Tips: Moist—brown sugar holds moisture; pull at moist crumbs (clean=dry). Rise—creamed butter+room-temp eggs trap air; oven shut 40min. Banana—black, coarse-mashed bananas + salt + vanilla make it sing.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
