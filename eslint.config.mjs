import ci from '@jlbelanger/ci/eslint';
import { defineConfig } from 'eslint/config';
import react from '@jlbelanger/ci/eslint-react';

export default defineConfig([
	{
		ignores: ['build/**/*', 'dist/**/*', 'example/build/**/*'],
	},
	...ci,
	...react,
	{
		files: ['**/*.jsx'],
		rules: {
			'@eslint-react/immutability': 0,
			'@eslint-react/no-context-provider': 0,
			'@eslint-react/no-missing-context-display-name': 0,
			'@eslint-react/no-unstable-default-props': 0,
			'@eslint-react/set-state-in-effect': 0,
			'@eslint-react/static-components': 0,
			'@eslint-react/use-state': 0,
			'perfectionist/sort-jsx-props': 0,
		},
	},
]);
