import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `ONE POUND, PERFECT BANANA CAKE
454g (1lb) each: flour, butter, sugar (½ white ½ brown), eggs (8-9), peeled very ripe bananas (~4). +9g baking powder, 6g salt, 3g cinnamon, 2tsp vanilla. Butter+eggs out 1h.
1. Oven 175C/350F. Line two 9x5in loaf pans, paper handles.
2. Beat butter+sugars 3-4min, pale+fluffy. Eggs in one by one+vanilla.
3. Mash bananas, pea-size lumps left. Fold flour mix+banana in turns: flour-banana-flour-banana-flour; stop: no streaks.
4. Pans ⅔ full. Bake 55-65min: top springs back, skewer: moist crumbs, not wet batter; centre 93-96C/200-205F. Foil-tent if browning fast.
5. Cool 15min, lift out, rest 1h, slice: crackled amber top, tender toffee crumb, banana perfume.
Variations: (1) Brown butter, cool 10min, +120g toasted walnuts. (2) Swirl 40g cocoa+60g sugar+2tbsp milk through half: marble.
Tips: Moist-brown sugar holds water; pull at moist crumbs (clean=dry). Rise-creaming+warm eggs trap air; oven shut 40min. Banana-black bananas, coarse mash+salt+vanilla.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
