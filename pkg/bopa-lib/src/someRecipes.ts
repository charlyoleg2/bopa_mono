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
  - vag
  - strof_mono
  - miniTools_mono
  - dedale_mono
  - feli_mono
  - ref_feli_mono
  - dust-mono
  - bopa_mono

- parametrix_vag
  - parametrix
  - create-parametrix
  - parametrix_vag
  - parame75
  - maker_parame75
  - ref_parameBlabla_mono

- systemix_vag
  - msysXyz
  - systemix_vag
  - mTestSungleton

- heliomir_vag
  - heliomir
  - heliomir-pages
  - heliomir_vag
  - parame78-pages
  - contrevent-mono
  - contrevent-pages

*/
