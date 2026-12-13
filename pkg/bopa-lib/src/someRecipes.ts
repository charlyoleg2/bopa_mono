// someRecipes.ts

import type { tRecipe } from './recipeZod.ts';

import json_recipe0 from '../recipe/recipe0.json' with { type: 'json' };
import json_ParamBlabla_mono from '../recipe/parameBlabla_mono.json' with { type: 'json' };
import json_Feli_cli from '../recipe/feli-cli.json' with { type: 'json' };

type tRecipeStock = Record<string, tRecipe>;

const recipeStock: tRecipeStock = {
	'recipe0.json': json_recipe0,
	'parameBlabla_mono.json': json_ParamBlabla_mono,
	'feli-cli.json': json_Feli_cli
	// feli sub-package
	// strof
	// vag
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
  - vag : js-cli for sub-repos
  - strof_mono : console address book
  - miniTools_vag
  - dedale_mono : sveltekit + hono
  - feli_mono : cli for static website
  - ref_feli_mono
  - dust-mono : demo of svelte, astro-starlight, uis and cli
  - bopa_mono : UI for boilerplate

- parametrix_vag
  - parametrix
  - create-parametrix : added in Bopa
  - parametrix_vag
  - parame75
  - maker_parame75
  - ref_parameBlabla_mono

- systemix_vag
  - msysXyz : experimental system break-down
  - systemix_vag
  - mTestSungleton : experimentation with js-singleton for bug-report

- heliomir_vag
  - heliomir : Energy brought by an heliostat
  - heliomir-pages
  - heliomir_vag
  - parame78-pages
  - contrevent-mono : UI thact calculates the nergy per window
  - contrevent-pages

*/
