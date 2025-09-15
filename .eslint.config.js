import tseslint from 'typescript-eslint';
import react from 'eslint-plugin-react';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import js from '@eslint/js';
import prettier from 'eslint-config-prettier';

/** @type {import("eslint").Linter.FlatConfig[]} */
export default [
    js.configs.recommended,
    ...tseslint.configs.recommendedTypeChecked,

    {
        files: ['**/*.ts', '**/*.tsx'],
        languageOptions: {
            parser: tseslint.parser,
            parserOptions: {
                project: true,
                tsconfigRootDir: process.cwd(),
                ecmaFeatures: { jsx: true },
            },
            sourceType: 'module',
        },
        plugins: {
            '@typescript-eslint': tseslint.plugin,
            react,
            'jsx-a11y': jsxA11y,
        },
        settings: {
            react: {
                version: 'detect',
                pragma: 'h',
                fragment: 'Fragment',
            },
        },
        rules: {
            'react/react-in-jsx-scope': 'off',
            'react/jsx-uses-react': 'off',
            '@typescript-eslint/no-explicit-any': 'warn',
            '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
            'jsx-a11y/anchor-is-valid': 'warn',
        },
    },

    prettier,
];
