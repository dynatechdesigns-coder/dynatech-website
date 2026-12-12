import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat({ baseDirectory: import.meta.dirname });

const config = [
  { ignores: [".next/**", "next-env.d.ts"] },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    // The existing site uses full page navigation for many internal links.
    rules: { "@next/next/no-html-link-for-pages": "warn" },
  },
];

export default config;
