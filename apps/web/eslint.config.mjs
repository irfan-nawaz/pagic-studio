// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import { FlatCompat } from "@eslint/eslintrc";
import js from "@eslint/js";
import storybook from "eslint-plugin-storybook";

const compat = new FlatCompat({
  baseDirectory: import.meta.dirname,
  recommendedConfig: js.configs.recommended,
});

const eslintIgnore = [
  ".git/",
  ".next/",
  "node_modules/",
  "dist/",
  "build/",
  "stories/",
  ".storybook/",
  "e2e/",
  "tests-examples/",
  "coverage/",
  "__tests__/",
  "*.min.js",
  "*.d.ts",
  "components/ui",
  "playwright-report/",
  "storybook-static/",
];

const eslintConfig = [
  {
    ignores: eslintIgnore,
  },
  ...compat.config({
    extends: [
      "eslint:recommended",
      "next",
      "prettier",
      "next/typescript",
      "next/core-web-vitals",
      "plugin:prettier/recommended",
      "plugin:@next/next/recommended",
    ],
    plugins: ["check-file", "prettier"],
    rules: {
      "prettier/prettier": ["error"],
      "prefer-arrow-callback": ["error"],
      "prefer-template": ["error"],
      semi: ["error"],
      quotes: ["error", "double"],
      "check-file/filename-naming-convention": [
        "error",
        {
          "**/*.{ts,tsx}": "KEBAB_CASE",
        },
        {
          ignoreMiddleExtensions: true,
        },
      ],
      "check-file/folder-naming-convention": [
        "error",
        {
          "src/**/!^[.*": "KEBAB_CASE",
        },
      ],
    },
    overrides: [
      {
        files: ["*.ts", "*.tsx", "*.js"],
        parser: "@typescript-eslint/parser",
      },
    ],
  }),
  ...storybook.configs["flat/recommended"],
];

export default eslintConfig;
