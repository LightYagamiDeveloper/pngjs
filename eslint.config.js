const js = require("@eslint/js");
const prettier = require("eslint-config-prettier/flat");
const globals = require("globals");

module.exports = [
  {
    ignores: ["browser.js", "test/imagediff.js"],
  },
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 2018,
      sourceType: "commonjs",
      globals: {
        ...globals.node,
        ...globals.es6,
      },
    },
    rules: {
      "no-var": "error",
    },
  },
  {
    files: ["test/*.js", "examples/*.js"],
    rules: {
      "no-console": "off",
    },
  },
  prettier,
];
