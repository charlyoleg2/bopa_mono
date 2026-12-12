// someRecipes.ts

import type { tRecipe } from './recipeZod.ts';

import json_ParamBlabla_mono from '../recipe/parameBlabla_mono.json' with { type: 'json' };
import json_Feli_cli from '../recipe/feli-cli.json' with { type: 'json' };

type tRecipeStock = Record<string, tRecipe>;

const recipeStock: tRecipeStock = {
	'parameBlabla_mono.json': json_ParamBlabla_mono,
	'feli-cli.json': json_Feli_cli
	// feli sub-package
	// strof
	// vag
};

export { recipeStock };
