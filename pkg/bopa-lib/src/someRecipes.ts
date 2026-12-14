// someRecipes.ts

import type { tRecipe } from './recipeZod.ts';

//import json_recipe0 from '../recipe/recipe0.json' with { type: 'json' };
import json_ParamBlabla_mono from '../recipe/parameBlabla-mono.json' with { type: 'json' };
import json_blabla_uis from '../recipe/blabla-uis.json' with { type: 'json' };
import json_blabla_uis_mono from '../recipe/blabla-uis-mono.json' with { type: 'json' };
import json_strofDir from '../recipe/strofDir.json' with { type: 'json' };
import json_blabla_vag from '../recipe/blabla-vag.json' with { type: 'json' };

type tRecipeStock = Record<string, tRecipe>;

const recipeStock: tRecipeStock = {
	//'recipe0.json': json_recipe0,
	'parameBlabla-mono.json': json_ParamBlabla_mono,
	'blabla-uis.json': json_blabla_uis,
	'blabla-uis-mono.json': json_blabla_uis_mono,
	'strofDir.json': json_strofDir,
	'blabla-vag.json': json_blabla_vag
};

export { recipeStock };

/*
- toptop_vag
  - toptop_vag
  - miniTools_vag
  - parametrix_vag
  - systemix_vag
  - heliomir_vag
  - archive_vag

- miniTools_vag
  - miniTools_vag
  - vag : js-cli for sub-repos
  - ref_blabla_vag
  - strof_mono : console address book
  - ref_strofDir
  - feli_mono : cli for static website
  - ref_feli_mono
  - dedale_mono : sveltekit + hono
  - dust-mono : demo of svelte, astro-starlight, uis and cli
  - bopa_mono : UI for boilerplate

- parametrix_vag
  - parametrix_vag
  - parametrix
  - create-parametrix : added in Bopa
  - parame75
  - maker_parame75
  - ref_parameBlabla_mono

- systemix_vag
  - systemix_vag
  - msysXyz : experimental system break-down
  - mTestSungleton : experimentation with js-singleton for bug-report

- heliomir_vag
  - heliomir_vag
  - heliomir : Energy brought by an heliostat
  - heliomir-pages
  - parame78-pages
  - contrevent-mono : UI thact calculates the nergy per window
  - contrevent-pages

*/
