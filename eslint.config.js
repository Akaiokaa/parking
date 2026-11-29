import js from '@eslint/js';

export default [
	js.configs.recommended,
	{
		languageOptions: {
			ecmaVersion: 2023,
			sourceType: 'module'
		}
	},
	{
		files: ['**/*.test.js'],
		languageOptions: { globals: { describe: 'readonly', it: 'readonly', expect: 'readonly' } }
	}
];
