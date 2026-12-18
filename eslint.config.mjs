import neostandard, { plugins } from 'neostandard'
import tseslint from 'typescript-eslint'
import tsParser from '@typescript-eslint/parser'

export default [
  // Global ignores. neostandard applies its own `ignores` option only to its configs, so the list lives here.
  {
    ignores: [
      '.next/**',
      'out/**',
      'build/**',
      'dist/**',
      'node_modules/**',
      'storybook-static/**',
      'playwright-report/**',
      'test-results/**',
      'public/**',
      // shadcn primitives: regenerate with `pnpm dlx shadcn add <name>` rather than restyle.
      'src/components/ui/**',
      '*.config.js',
      '*.config.ts',
      '*.config.mjs',
      'next-env.d.ts',
      '.env*',
      '.git/**'
    ]
  },

  ...tseslint.configs.recommended,

  ...neostandard({ ts: true }),

  {
    plugins: {
      '@stylistic': plugins['@stylistic']
    },
    rules: {
      '@typescript-eslint/no-empty-object-type': 'off',
      'comma-dangle': ['error', 'never'],
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': ['warn', {
        argsIgnorePattern: '^_',
        varsIgnorePattern: '^_',
        caughtErrorsIgnorePattern: '^_'
      }],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-non-null-assertion': 'warn',
      '@stylistic/indent': ['error', 2, { SwitchCase: 1 }],
      '@stylistic/quotes': ['error', 'single', { avoidEscape: true, allowTemplateLiterals: 'always' }],
      '@stylistic/semi': ['error', 'never'],
      '@stylistic/comma-spacing': ['error', { before: false, after: true }],
      '@stylistic/key-spacing': ['error', { beforeColon: false, afterColon: true, mode: 'strict' }],
      '@stylistic/arrow-spacing': ['error', { before: true, after: true }],
      '@stylistic/object-curly-spacing': ['error', 'always'],
      '@stylistic/array-bracket-spacing': ['error', 'never'],
      '@stylistic/space-before-blocks': ['error', 'always'],
      '@stylistic/keyword-spacing': ['error', { before: true, after: true }],
      '@stylistic/space-infix-ops': 'error',
      '@stylistic/brace-style': ['error', '1tbs', { allowSingleLine: true }],
      '@stylistic/member-delimiter-style': ['error', {
        multiline: { delimiter: 'none', requireLast: true },
        singleline: { delimiter: 'comma', requireLast: false }
      }],
      '@stylistic/padding-line-between-statements': ['error',
        { blankLine: 'always', prev: '*', next: ['interface', 'type', 'function', 'class', 'export'] },
        { blankLine: 'always', prev: ['interface', 'type', 'function', 'class'], next: '*' },
        { blankLine: 'always', prev: 'import', next: '*' },
        { blankLine: 'any', prev: 'import', next: 'import' },
        { blankLine: 'always', prev: ['const', 'let', 'var'], next: '*' },
        { blankLine: 'any', prev: ['const', 'let', 'var'], next: ['const', 'let', 'var'] }
      ],
      '@stylistic/max-len': ['warn', {
        code: 120,
        tabWidth: 2,
        ignoreUrls: true,
        ignoreStrings: true,
        ignoreTemplateLiterals: true,
        ignoreRegExpLiterals: true
      }],
      '@stylistic/multiline-ternary': ['error', 'always-multiline'],
      '@stylistic/operator-linebreak': ['error', 'before', {
        overrides: { '=': 'after', '+=': 'none', '-=': 'none' }
      }]
    }
  },

  {
    files: ['src/**/*.{js,jsx,ts,tsx}'],
    languageOptions: {
      parser: tsParser,
      parserOptions: { ecmaFeatures: { jsx: true } }
    },
    rules: {
      // Keep forms and buttons on the shared primitives so focus, sizing and theming stay consistent.
      'no-restricted-syntax': [
        'error',
        {
          selector: "JSXOpeningElement[name.name='input']",
          message: 'Use Input, Checkbox, or another component from @/components/ui instead of a raw <input>.'
        },
        {
          selector: "JSXOpeningElement[name.name='select']",
          message: 'Use Select from @/components/ui instead of a raw <select>.'
        },
        {
          selector: "JSXOpeningElement[name.name='textarea']",
          message: 'Use Textarea from @/components/ui instead of a raw <textarea>.'
        },
        {
          selector: "JSXOpeningElement[name.name='button']",
          message: 'Use Button from @/components/ui instead of a raw <button>.'
        }
      ]
    }
  }
]
