# Changelog

## v4.3.0

[compare changes](https://github.com/Mokkapps/nuxt-email-renderer/compare/v4.2.2...v4.3.0)

### 🚀 Enhancements

- Add typedTemplates option to type renderEmailComponent by template ([5b4c74e](https://github.com/Mokkapps/nuxt-email-renderer/commit/5b4c74e))

### 🩹 Fixes

- Apply padding of ESection, EContainer and ERow to a table cell ([0d2c2a7](https://github.com/Mokkapps/nuxt-email-renderer/commit/0d2c2a7))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v4.2.2

[compare changes](https://github.com/Mokkapps/nuxt-email-renderer/compare/v4.2.1...v4.2.2)

### 🩹 Fixes

- **deps:** Unpin @vitejs/plugin-vue now that 6.1.2 supports Nitro builds ([fad2297](https://github.com/Mokkapps/nuxt-email-renderer/commit/fad2297))

### ❤️ Contributors

- Jonas Thelemann <e-mail@jonas-thelemann.de>

## v4.2.1

[compare changes](https://github.com/Mokkapps/nuxt-email-renderer/compare/v4.2.0...v4.2.1)

### 🩹 Fixes

- Inline plain CSS imports in server builds ([bc2a9f1](https://github.com/Mokkapps/nuxt-email-renderer/commit/bc2a9f1))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v4.2.0

[compare changes](https://github.com/Mokkapps/nuxt-email-renderer/compare/v4.1.2...v4.2.0)

### 🚀 Enhancements

- Support Nuxt 5 and Nitro 3 alongside Nuxt 4 ([8963eec](https://github.com/Mokkapps/nuxt-email-renderer/commit/8963eec))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v4.1.2

[compare changes](https://github.com/Mokkapps/nuxt-email-renderer/compare/v4.1.1...v4.1.2)

### 🩹 Fixes

- Pin @vitejs/plugin-vue to 6.1.0 to keep Nitro builds working ([eb569f5](https://github.com/Mokkapps/nuxt-email-renderer/commit/eb569f5))

### ✅ Tests

- Give the compatibility install its own timeout ([1bd5292](https://github.com/Mokkapps/nuxt-email-renderer/commit/1bd5292))
- Resolve the compatibility fixture dir to its real path ([48e7d80](https://github.com/Mokkapps/nuxt-email-renderer/commit/48e7d80))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v4.1.1

[compare changes](https://github.com/Mokkapps/nuxt-email-renderer/compare/v4.1.0...v4.1.1)

### 🩹 Fixes

- **docs:** Repair and restructure homepage ([29d7b6f](https://github.com/Mokkapps/nuxt-email-renderer/commit/29d7b6f))
- Run the devtools handlers and renderEmailComponent on nuxt/server ([f96cc67](https://github.com/Mokkapps/nuxt-email-renderer/commit/f96cc67))

### ❤️ Contributors

- Jonas Thelemann <e-mail@jonas-thelemann.de>
- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v4.1.0

[compare changes](https://github.com/Mokkapps/nuxt-email-renderer/compare/v4.0.0...v4.1.0)

### 🚀 Enhancements

- Support static TypeScript locale files ([6141620](https://github.com/Mokkapps/nuxt-email-renderer/commit/6141620))

### 🩹 Fixes

- Use single quotes in locale loader test ([2f06af9](https://github.com/Mokkapps/nuxt-email-renderer/commit/2f06af9))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v4.0.0

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v3.0.0...v4.0.0)

### 🚀 Enhancements

- ⚠️  Require Nuxt 4.1 and simplify the build pipeline ([0660548](https://github.com/mokkapps/nuxt-email-renderer/commit/0660548))
- ⚠️  Always return { html, text?, subject? } from renderEmailComponent ([465223c](https://github.com/mokkapps/nuxt-email-renderer/commit/465223c))

### 🩹 Fixes

- Type the preview props hook, load defineI18nConfig, drop dead code ([6af9dfa](https://github.com/mokkapps/nuxt-email-renderer/commit/6af9dfa))

### 💅 Refactors

- Drop workarounds the dependency upgrades made obsolete ([51d60b8](https://github.com/mokkapps/nuxt-email-renderer/commit/51d60b8))

### 📖 Documentation

- Clarify email dark mode support ([ec91d26](https://github.com/mokkapps/nuxt-email-renderer/commit/ec91d26))
- Set the site URL required by the sitemap module ([3a8dddd](https://github.com/mokkapps/nuxt-email-renderer/commit/3a8dddd))
- Use Node's built-in SQLite instead of better-sqlite3 ([cca4948](https://github.com/mokkapps/nuxt-email-renderer/commit/cca4948))

### 📦 Build

- Declare nuxt >=4.1.0 as peer dependency ([50d90f5](https://github.com/mokkapps/nuxt-email-renderer/commit/50d90f5))

### 🏡 Chore

- Upgrade to Nuxt 4.6.4 and drop resolutions and patch ([3a72a7f](https://github.com/mokkapps/nuxt-email-renderer/commit/3a72a7f))
- Upgrade dev tooling to the latest major versions ([5544032](https://github.com/mokkapps/nuxt-email-renderer/commit/5544032))
- Upgrade marked, shiki, html-to-text and js-beautify ([baa4167](https://github.com/mokkapps/nuxt-email-renderer/commit/baa4167))

### ✅ Tests

- Cover build output, dev API, render options and types ([aa31aaa](https://github.com/mokkapps/nuxt-email-renderer/commit/aa31aaa))
- Run npm.cmd through a shell on Windows ([22fa47e](https://github.com/mokkapps/nuxt-email-renderer/commit/22fa47e))
- Check out compatibility fixtures with LF on Windows ([2c24e36](https://github.com/mokkapps/nuxt-email-renderer/commit/2c24e36))

### 🤖 CI

- Release to npm from GitHub Actions ([56bf04d](https://github.com/mokkapps/nuxt-email-renderer/commit/56bf04d))

#### ⚠️ Breaking Changes

- ⚠️  Require Nuxt 4.1 and simplify the build pipeline ([0660548](https://github.com/mokkapps/nuxt-email-renderer/commit/0660548))
- ⚠️  Always return { html, text?, subject? } from renderEmailComponent ([465223c](https://github.com/mokkapps/nuxt-email-renderer/commit/465223c))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v3.0.0

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v2.11.2...v3.0.0)

### 🩹 Fixes

- Keep email runtime config private ([ca197d4](https://github.com/mokkapps/nuxt-email-renderer/commit/ca197d4))

### 📖 Documentation

- Document private config and require docs review ([76b57b6](https://github.com/mokkapps/nuxt-email-renderer/commit/76b57b6))
- Explain migration from public email config ([e56ccfd](https://github.com/mokkapps/nuxt-email-renderer/commit/e56ccfd))

### 🏡 Chore

- Add agent-agnostic AI agent setup ([d336c40](https://github.com/mokkapps/nuxt-email-renderer/commit/d336c40))

### ✅ Tests

- Cover layered JSON locales and duplicate locale entries ([171dc2a](https://github.com/mokkapps/nuxt-email-renderer/commit/171dc2a))

### ❤️ Contributors

- Michael Hoffmann <michael.hoffmann@mokkapps.de>

## v2.11.2

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v2.11.1...v2.11.2)

### 🩹 Fixes

- Compile email components with Nitro's Vite environment ([34a8565](https://github.com/mokkapps/nuxt-email-renderer/commit/34a8565))
- Check @nuxtjs/i18n options instead of casting to any ([6f639d0](https://github.com/mokkapps/nuxt-email-renderer/commit/6f639d0))

### 🤖 CI

- Enable corepack before setup-node in the compatibility job ([b53be33](https://github.com/mokkapps/nuxt-email-renderer/commit/b53be33))

### ❤️ Contributors

- Michael Hoffmann <michael.hoffmann@mokkapps.de>

## v2.11.1

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v2.11.0...v2.11.1)

### 🩹 Fixes

- Propagate code highlighting flag to Nitro replace ([1185b94](https://github.com/mokkapps/nuxt-email-renderer/commit/1185b94))

## v2.11.0

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v2.10.0...v2.11.0)

### 🚀 Enhancements

- Add globalCss option and CSS ?inline import support ([eaf1956](https://github.com/mokkapps/nuxt-email-renderer/commit/eaf1956))
- Support YAML locale files for i18n ([359f9cb](https://github.com/mokkapps/nuxt-email-renderer/commit/359f9cb))

### 🩹 Fixes

- Rename absolutePath to resolvedPath and improve CSS injection docs and comments ([5fbf018](https://github.com/mokkapps/nuxt-email-renderer/commit/5fbf018))
- Use runtimeConfig for global CSS instead of virtual module to fix unit tests ([07a1b4c](https://github.com/mokkapps/nuxt-email-renderer/commit/07a1b4c))

### 💅 Refactors

- Improve variable naming for clarity in CSS injection code ([d4487be](https://github.com/mokkapps/nuxt-email-renderer/commit/d4487be))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v2.10.0

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v2.9.0...v2.10.0)

### 🚀 Enhancements

- Add codeHighlighting option to exclude ECodeBlock and Shiki ([e7d13a1](https://github.com/mokkapps/nuxt-email-renderer/commit/e7d13a1))

### 💅 Refactors

- Address review feedback on component path filtering ([55ac030](https://github.com/mokkapps/nuxt-email-renderer/commit/55ac030))

### 📖 Documentation

- Clarify codeHighlighting excludes ECodeBlock and Shiki ([48a6898](https://github.com/mokkapps/nuxt-email-renderer/commit/48a6898))

### 🏡 Chore

- Refine destructuring naming in component filter ([b0a54da](https://github.com/mokkapps/nuxt-email-renderer/commit/b0a54da))

### ✅ Tests

- Tighten component filtering assertions ([90713b3](https://github.com/mokkapps/nuxt-email-renderer/commit/90713b3))

### 🎨 Styles

- Simplify boolean assignment and test assertions ([8528d99](https://github.com/mokkapps/nuxt-email-renderer/commit/8528d99))

## v2.9.0

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v2.8.0...v2.9.0)

### 🚀 Enhancements

- Dynamic content in devtools preview via hook ([b6da7de](https://github.com/mokkapps/nuxt-email-renderer/commit/b6da7de))

### 🩹 Fixes

- Update path handling in nitroInlineAssetPlugin for OS consistency ([35a1175](https://github.com/mokkapps/nuxt-email-renderer/commit/35a1175))

### ❤️ Contributors

- David De Sloovere <david.desloovere@alistar.net>

## v2.8.0

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v2.7.0...v2.8.0)

## v2.7.0

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v2.6.0...v2.7.0)

### 🏡 Chore

- Remove unnecessary blank line in basic.test.ts ([0656870](https://github.com/mokkapps/nuxt-email-renderer/commit/0656870))
- Upgrade dependencies within current major versions ([29cc4da](https://github.com/mokkapps/nuxt-email-renderer/commit/29cc4da))
- Upgrade @nuxt/test-utils to v4 and Vitest 4 ([036697f](https://github.com/mokkapps/nuxt-email-renderer/commit/036697f))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v2.6.0

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v2.5.5...v2.6.0)

## v2.5.5

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v2.5.4...v2.5.5)

### 🩹 Fixes

- Remove duplicate locales in runtimeConfig.public.i18n caused by defu array concatenation ([7aa8e8b](https://github.com/mokkapps/nuxt-email-renderer/commit/7aa8e8b))

## v2.5.4

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v2.5.3...v2.5.4)

### 🩹 Fixes

- Support $t in email templates when using layers with @nuxtjs/i18n v10 ([2d95f6f](https://github.com/mokkapps/nuxt-email-renderer/commit/2d95f6f))
- Throw descriptive error when vue-i18n is missing instead of silent fallback ([482714f](https://github.com/mokkapps/nuxt-email-renderer/commit/482714f))

### 💅 Refactors

- Simplify i18n integration - single setupI18n function, no event context path ([ee38745](https://github.com/mokkapps/nuxt-email-renderer/commit/ee38745))

### ✅ Tests

- Improve i18n test coverage and remove redundant no-event handler ([f548ed0](https://github.com/mokkapps/nuxt-email-renderer/commit/f548ed0))

## v2.5.3

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v2.5.2...v2.5.3)

### 🩹 Fixes

- Remove subject type from fetch response in EmailTemplateViewer ([b4097d5](https://github.com/mokkapps/nuxt-email-renderer/commit/b4097d5))

### ❤️ Contributors

- Sruusk ([@sruusk](https://github.com/sruusk))

## v2.5.2

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v2.5.1...v2.5.2)

### 🩹 Fixes

- Always setup i18n to support $t() in email templates without requiring event/locale options ([163f16a](https://github.com/mokkapps/nuxt-email-renderer/commit/163f16a))
- Remove trailing blank line in i18n.test.ts to satisfy lint rule ([5e91d99](https://github.com/mokkapps/nuxt-email-renderer/commit/5e91d99))

## v2.5.1

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v2.5.0...v2.5.1)

## v2.5.0

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v2.4.0...v2.5.0)

## v2.4.0

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v2.3.0...v2.4.0)

### 🏡 Chore

- **release:** V2.3.1 ([d1a7e3a](https://github.com/mokkapps/nuxt-email-renderer/commit/d1a7e3a))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v2.3.1

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v2.3.0...v2.3.1)

## v2.3.0

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v2.2.0...v2.3.0)

### 🚀 Enhancements

- **docs:** Add llms configuration for email rendering ([bd8a98c](https://github.com/mokkapps/nuxt-email-renderer/commit/bd8a98c))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v2.2.0

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v2.1.4...v2.2.0)

## v2.1.4

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v2.1.3...v2.1.4)

## v2.1.3

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v2.1.2...v2.1.3)

### 🏡 Chore

- Bump dependencies ([70a78c6](https://github.com/mokkapps/nuxt-email-renderer/commit/70a78c6))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v2.1.2

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v2.1.1...v2.1.2)

### 🩹 Fixes

- Mark vue-i18n as external to avoid build errors when not installed ([977bf41](https://github.com/mokkapps/nuxt-email-renderer/commit/977bf41))

### 📖 Documentation

- Enhance documentation for internationalization in email templates ([8c57b4c](https://github.com/mokkapps/nuxt-email-renderer/commit/8c57b4c))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v2.1.1

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v2.1.0...v2.1.1)

### 🩹 Fixes

- Update import path for useRuntimeConfig in setupI18nFromRuntimeConfig ([017eb42](https://github.com/mokkapps/nuxt-email-renderer/commit/017eb42))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v2.1.0

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v2.0.3...v2.1.0)

### 🚀 Enhancements

- **i18n:** Add i18n support for email rendering ([f78546d](https://github.com/mokkapps/nuxt-email-renderer/commit/f78546d))

### 🤖 CI

- Add CI workflow for documentation deployment ([b8b526b](https://github.com/mokkapps/nuxt-email-renderer/commit/b8b526b))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v2.1.0 (Unreleased)

### 🚀 Features

- **i18n Support**: Added internationalization support for email templates when `@nuxtjs/i18n` is installed
  - Automatically detects and configures i18n from your Nuxt app
  - Supports rendering emails in different locales via `locale` option
  - Loads i18n messages at build time for server-side rendering
  - Added `locale` and `event` parameters to `renderEmailComponent` options
  - Comprehensive test coverage with 4 test cases covering multiple locales
  - Full documentation in `/docs/content/1.getting-started/7.i18n.md`

### 📦 Dependencies

- Added `@nuxtjs/i18n` >= 8.0.0 as optional peer dependency
- Added `vue-i18n` >= 9.0.0 as optional peer dependency

## v2.0.3

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v2.0.2...v2.0.3)

### 🩹 Fixes

- Auto-import renderEmailComponent with correct types ([7a8d1af](https://github.com/mokkapps/nuxt-email-renderer/commit/7a8d1af))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v2.0.2

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v2.0.1...v2.0.2)

### 🩹 Fixes

- TS error for #nuxt-email-renderer imports ([d56fb9b](https://github.com/mokkapps/nuxt-email-renderer/commit/d56fb9b))

### 📖 Documentation

- Correct package name in installation instructions ([a32e7db](https://github.com/mokkapps/nuxt-email-renderer/commit/a32e7db))
- Remove outdated server API card from installation guide ([483b029](https://github.com/mokkapps/nuxt-email-renderer/commit/483b029))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v2.0.1

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v2.0.0...v2.0.1)

## v2.0.0

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v0.0.23...v2.0.0)

### 🚀 Enhancements

- Add auto-generated type declarations for email components ([b072e6a](https://github.com/mokkapps/nuxt-email-renderer/commit/b072e6a))
- ⚠️ Only expose API endpoints in dev mode for DevTools ([1a9f92f](https://github.com/mokkapps/nuxt-email-renderer/commit/1a9f92f))

### 📖 Documentation

- Update installation instructions for nuxt-email-renderer ([e544a84](https://github.com/mokkapps/nuxt-email-renderer/commit/e544a84))

### 🏡 Chore

- **release:** V1.0.0 ([545cd2e](https://github.com/mokkapps/nuxt-email-renderer/commit/545cd2e))

#### ⚠️ Breaking Changes

- ⚠️ Only expose API endpoints in dev mode for DevTools ([1a9f92f](https://github.com/mokkapps/nuxt-email-renderer/commit/1a9f92f))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v1.0.0

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v0.0.23...v1.0.0)

### 🚀 Enhancements

- Add auto-generated type declarations for email components ([b072e6a](https://github.com/mokkapps/nuxt-email-renderer/commit/b072e6a))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v0.0.23

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v0.0.22...v0.0.23)

### 🩹 Fixes

- Prerendering errors in combination with Nuxt UI v4 ([437d4a6](https://github.com/mokkapps/nuxt-email-renderer/commit/437d4a6))

### ✅ Tests

- Add Nuxt UI prerendering E2E test ([e5612a4](https://github.com/mokkapps/nuxt-email-renderer/commit/e5612a4))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v0.0.22

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v0.0.21...v0.0.22)

### 🩹 Fixes

- Revert 500 server prerendering fixes ([c30e18b](https://github.com/mokkapps/nuxt-email-renderer/commit/c30e18b))
- Remove unused 'to' links from index.md ([12a8214](https://github.com/mokkapps/nuxt-email-renderer/commit/12a8214))
- Inline Vue compiler dependencies in module setup and remove redundant nitro externals configuration ([0c84016](https://github.com/mokkapps/nuxt-email-renderer/commit/0c84016))

### 💅 Refactors

- Streamline component exports in index.ts ([e1a4722](https://github.com/mokkapps/nuxt-email-renderer/commit/e1a4722))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v0.0.21

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v0.0.20...v0.0.21)

### 🩹 Fixes

- Improve error handling and ensure Vue plugin is always added for email template rendering ([7fa6ec8](https://github.com/mokkapps/nuxt-email-renderer/commit/7fa6ec8))
- Improve error handling and ensure Vue plugin is always added for email template rendering ([810fab0](https://github.com/mokkapps/nuxt-email-renderer/commit/810fab0))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v0.0.20

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v0.0.19...v0.0.20)

### 🩹 Fixes

- 500 prerendering server errors ([44c5e93](https://github.com/mokkapps/nuxt-email-renderer/commit/44c5e93))

### 📖 Documentation

- Update import path for renderEmailComponent in usage documentation ([8b9849c](https://github.com/mokkapps/nuxt-email-renderer/commit/8b9849c))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v0.0.19

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v0.0.18...v0.0.19)

### 🚀 Enhancements

- Add module for renderEmailComponent and update import path ([2232a38](https://github.com/mokkapps/nuxt-email-renderer/commit/2232a38))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v0.0.18

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v0.0.17...v0.0.18)

### 🚀 Enhancements

- Add MIT License file to the repository ([0adfeb4](https://github.com/mokkapps/nuxt-email-renderer/commit/0adfeb4))
- Add issue templates for bug reports, feature requests, and questions ([396e673](https://github.com/mokkapps/nuxt-email-renderer/commit/396e673))
- Add renderEmailComponent server utility method ([44a81c3](https://github.com/mokkapps/nuxt-email-renderer/commit/44a81c3))

### 🩹 Fixes

- Update documentation for email rendering API responses and template usage ([945097b](https://github.com/mokkapps/nuxt-email-renderer/commit/945097b))
- Update variable name in README for consistency in user greeting ([8705024](https://github.com/mokkapps/nuxt-email-renderer/commit/8705024))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v0.0.17

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v0.0.16...v0.0.17)

### 🩹 Fixes

- On HMR update email template imports and enhance Nitro configuration for better rendering ([ac80fe4](https://github.com/mokkapps/nuxt-email-renderer/commit/ac80fe4))
- On HMR update email template imports and enhance Nitro configuration for better rendering ([df81fa4](https://github.com/mokkapps/nuxt-email-renderer/commit/df81fa4))

### 💅 Refactors

- Change component exports to default for consistency ([5f3b6fb](https://github.com/mokkapps/nuxt-email-renderer/commit/5f3b6fb))

### 📖 Documentation

- Update migration guide to reflect removal of Rollup config and renumber steps ([ea725ee](https://github.com/mokkapps/nuxt-email-renderer/commit/ea725ee))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v0.0.16

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v0.0.15...v0.0.16)

### 🚀 Enhancements

- Add image support and update README with screenshot for Nuxt Email Renderer ([4ded954](https://github.com/mokkapps/nuxt-email-renderer/commit/4ded954))
- **docs:** Integrate nuxt-umami module ([816b506](https://github.com/mokkapps/nuxt-email-renderer/commit/816b506))
- **ci:** Add environment variables for Nuxt Umami in CI workflow ([4a706a8](https://github.com/mokkapps/nuxt-email-renderer/commit/4a706a8))
- **ci:** Add Nuxt Umami environment variables to CI workflow ([9729d6d](https://github.com/mokkapps/nuxt-email-renderer/commit/9729d6d))
- Configure Umami environment variables in Nuxt config ([9afa723](https://github.com/mokkapps/nuxt-email-renderer/commit/9afa723))
- Remove proxy configuration from Umami settings in Nuxt config ([032cdf2](https://github.com/mokkapps/nuxt-email-renderer/commit/032cdf2))
- Add EMarkdown component for rendering markdown content with customizable styles ([f5a98d1](https://github.com/mokkapps/nuxt-email-renderer/commit/f5a98d1))

### 📖 Documentation

- Add "Used by" section to README and include links to Weekly Vue News and Nuxt Starter Kit ([b00fbda](https://github.com/mokkapps/nuxt-email-renderer/commit/b00fbda))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v0.0.15

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v0.0.14...v0.0.15)

### 🔥 Performance

- Improve Shiki performance in DevTools ([14991fc](https://github.com/mokkapps/nuxt-email-renderer/commit/14991fc))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v0.0.14

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v0.0.13...v0.0.14)

### 🚀 Enhancements

- Implement EmailSendButton and BaseButton components for sending test emails ([431a2be](https://github.com/mokkapps/nuxt-email-renderer/commit/431a2be))
- Enhance EmailTemplateViewer with HTML content mode and improve EmailPreviewPane rendering ([e3e3c6c](https://github.com/mokkapps/nuxt-email-renderer/commit/e3e3c6c))
- Integrate Shiki for syntax highlighting in EmailSourceCodeViewer ([ef383b7](https://github.com/mokkapps/nuxt-email-renderer/commit/ef383b7))
- Update layout and improve template selection in EmailTemplateViewer ([e5ff775](https://github.com/mokkapps/nuxt-email-renderer/commit/e5ff775))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v0.0.13

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v0.0.12...v0.0.13)

### 🚀 Enhancements

- Add pretty option to EmailTemplateViewer POST request ([1d19bec](https://github.com/mokkapps/nuxt-email-renderer/commit/1d19bec))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v0.0.12

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v0.0.11...v0.0.12)

### 🚀 Enhancements

- Update EmailPreviewPane to use viewMode prop for responsive design ([f09d9f9](https://github.com/mokkapps/nuxt-email-renderer/commit/f09d9f9))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v0.0.11

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v0.0.10...v0.0.11)

### 🩹 Fixes

- Update sandbox attribute to allow scripts in email preview ([de3ab38](https://github.com/mokkapps/nuxt-email-renderer/commit/de3ab38))

### 💅 Refactors

- Use Nuxt Kit logger ([e8141b5](https://github.com/mokkapps/nuxt-email-renderer/commit/e8141b5))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v0.0.10

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v0.0.9...v0.0.10)

### 🚀 Enhancements

- Improve email template loading and selection experience ([38c9751](https://github.com/mokkapps/nuxt-email-renderer/commit/38c9751))
- Refactor email template viewer components for improved structure and loading experience ([aafff42](https://github.com/mokkapps/nuxt-email-renderer/commit/aafff42))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v0.0.9

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v0.0.8...v0.0.9)

### 🚀 Enhancements

- Enhance email template types and global availability ([986e089](https://github.com/mokkapps/nuxt-email-renderer/commit/986e089))

### 🩹 Fixes

- Update StackBlitz iframe source URL in playground component ([5dc0dbc](https://github.com/mokkapps/nuxt-email-renderer/commit/5dc0dbc))

### 💅 Refactors

- Simplify email template components and improve layout ([9e12c46](https://github.com/mokkapps/nuxt-email-renderer/commit/9e12c46))

### 📖 Documentation

- Update README ([a9d0245](https://github.com/mokkapps/nuxt-email-renderer/commit/a9d0245))
- Update README ([9d14122](https://github.com/mokkapps/nuxt-email-renderer/commit/9d14122))
- Update README ([65b2abc](https://github.com/mokkapps/nuxt-email-renderer/commit/65b2abc))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v0.0.8

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v0.0.7...v0.0.8)

### 🚀 Enhancements

- Update documentation for dynamic imports and add new components for email rendering ([3f6f916](https://github.com/mokkapps/nuxt-email-renderer/commit/3f6f916))
- Update documentation for Nuxt Email Renderer migration and project structure ([0814242](https://github.com/mokkapps/nuxt-email-renderer/commit/0814242))
- Refactor ECodeBlock component and add StackOverflowNewsletterWithCode component ([02bcfa7](https://github.com/mokkapps/nuxt-email-renderer/commit/02bcfa7))
- Enhance DevTools UI ([eb51179](https://github.com/mokkapps/nuxt-email-renderer/commit/eb51179))

### 🩹 Fixes

- Remove unnecessary whitespace in email templates ([2ff4547](https://github.com/mokkapps/nuxt-email-renderer/commit/2ff4547))

### 💅 Refactors

- Remove unused copyRenderedHtml function and update ESLint rules for playground ([cb87404](https://github.com/mokkapps/nuxt-email-renderer/commit/cb87404))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v0.0.7

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v0.0.6...v0.0.7)

### 🚀 Enhancements

- Add support for .vue file extensions in components directory ([76c1c56](https://github.com/mokkapps/nuxt-email-renderer/commit/76c1c56))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v0.0.6

[compare changes](https://github.com/mokkapps/nuxt-email-renderer/compare/v0.0.5...v0.0.6)

### 🚀 Enhancements

- Add better templates ([c30e030](https://github.com/mokkapps/nuxt-email-renderer/commit/c30e030))
- Implement source code retrieval for email templates ([2713f17](https://github.com/mokkapps/nuxt-email-renderer/commit/2713f17))
- Refactor API endpoints and improved docs ([0deb180](https://github.com/mokkapps/nuxt-email-renderer/commit/0deb180))

### 🏡 Chore

- Update test command to include coverage and add coverage configuration in vitest.config.ts ([505732a](https://github.com/mokkapps/nuxt-email-renderer/commit/505732a))

### ✅ Tests

- Update snapshot for rendered email HTML in E2E Layer API tests ([334c195](https://github.com/mokkapps/nuxt-email-renderer/commit/334c195))

### 🤖 CI

- Show coverage report ([28d816d](https://github.com/mokkapps/nuxt-email-renderer/commit/28d816d))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v0.0.5

[compare changes](https://github.com/mokkapps/nuxt-email/compare/v0.0.4...v0.0.5)

### 🚀 Enhancements

- **api:** Change email rendering endpoint to POST and add more render options ([5934227](https://github.com/mokkapps/nuxt-email/commit/5934227))
- Implement email template rendering with dynamic imports and virtual modules ([1ce58d2](https://github.com/mokkapps/nuxt-email/commit/1ce58d2))
- Add docs ([cc2a565](https://github.com/mokkapps/nuxt-email/commit/cc2a565))

### 🩹 Fixes

- Update build commands for GitHub Pages deployment in docs.yml and package.json ([70ac8d4](https://github.com/mokkapps/nuxt-email/commit/70ac8d4))

### 🏡 Chore

- Update Node.js setup action to v5 and switch to pnpm for package management ([9bbe746](https://github.com/mokkapps/nuxt-email/commit/9bbe746))

### ✅ Tests

- Add E2E tests for email rendering API ([3d7032f](https://github.com/mokkapps/nuxt-email/commit/3d7032f))
- Test rendering with props & layers ([4509ab6](https://github.com/mokkapps/nuxt-email/commit/4509ab6))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v0.0.4

[compare changes](https://github.com/mokkapps/nuxt-email/compare/v0.0.2...v0.0.4)

### 🚀 Enhancements

- Add custom module and configure nuxtEmailRenderer settings ([08e3bf0](https://github.com/mokkapps/nuxt-email/commit/08e3bf0))
- **playground:** Implement email template selection and preview functionality ([177c2d0](https://github.com/mokkapps/nuxt-email/commit/177c2d0))
- **playground:** Implement email template selection and preview functionality ([527f27c](https://github.com/mokkapps/nuxt-email/commit/527f27c))
- Add empty state & fix TS errors ([b3c4504](https://github.com/mokkapps/nuxt-email/commit/b3c4504))

### 🩹 Fixes

- **devtools:** Fetch email templates and render them dynamically from API ([5a9f977](https://github.com/mokkapps/nuxt-email/commit/5a9f977))

### 🏡 Chore

- **release:** V0.0.3 ([8290a14](https://github.com/mokkapps/nuxt-email/commit/8290a14))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v0.0.3

[compare changes](https://github.com/mokkapps/nuxt-email/compare/v0.0.2...v0.0.3)

### 🚀 Enhancements

- Add custom module and configure nuxtEmailRenderer settings ([08e3bf0](https://github.com/mokkapps/nuxt-email/commit/08e3bf0))
- **playground:** Implement email template selection and preview functionality ([5a32834](https://github.com/mokkapps/nuxt-email/commit/5a32834))

### 🩹 Fixes

- **devtools:** Fetch email templates and render them dynamically from API ([f2d24b6](https://github.com/mokkapps/nuxt-email/commit/f2d24b6))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v0.0.2

[compare changes](https://github.com/mokkapps/nuxt-email/compare/v0.0.1...v0.0.2)

### 🩹 Fixes

- Rename config key from nuxtEmail to nuxtEmailRenderer for clarity ([6e99249](https://github.com/mokkapps/nuxt-email/commit/6e99249))

### 🤖 CI

- Switch from npm to pnpm for dependency management and scripts ([4e783dc](https://github.com/mokkapps/nuxt-email/commit/4e783dc))
- Switch from npm to pnpm for dependency management and scripts ([cc04a37](https://github.com/mokkapps/nuxt-email/commit/cc04a37))
- Switch from npm to pnpm for dependency management and scripts ([549dbe8](https://github.com/mokkapps/nuxt-email/commit/549dbe8))
- Update pnpm workspace configuration and adjust build scripts ([14b9e4f](https://github.com/mokkapps/nuxt-email/commit/14b9e4f))
- Rename project and update dependencies to devDependencies ([9d8a14c](https://github.com/mokkapps/nuxt-email/commit/9d8a14c))
- Update @nuxt/ui to version 4.0.0-beta.0 and adjust peer dependencies ([fd9a053](https://github.com/mokkapps/nuxt-email/commit/fd9a053))
- Update dependencies and add @nuxt/devtools-kit and nuxt ([e65d15f](https://github.com/mokkapps/nuxt-email/commit/e65d15f))
- Rename project to nuxt-email-renderer-devtools and update workspace configuration ([2b96a87](https://github.com/mokkapps/nuxt-email/commit/2b96a87))
- Add playwright-core dependency to enhance testing capabilities ([65fca84](https://github.com/mokkapps/nuxt-email/commit/65fca84))
- Update typescript version specifier to allow minor updates ([5096568](https://github.com/mokkapps/nuxt-email/commit/5096568))
- Update package resolutions for nuxt, typescript, and vite ([25811a7](https://github.com/mokkapps/nuxt-email/commit/25811a7))
- Add happy-dom dependency and update vitest configuration ([ec57a15](https://github.com/mokkapps/nuxt-email/commit/ec57a15))
- Update dev:prepare script to include nuxi prepare step ([9c0e4af](https://github.com/mokkapps/nuxt-email/commit/9c0e4af))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))

## v0.0.1

[compare changes](https://github.com/mokkapps/nuxt-email/compare/v0.1.1...v0.0.1)

### 🏡 Chore

- **release:** V0.1.1 ([b766146](https://github.com/mokkapps/nuxt-email/commit/b766146))
- Rename to nuxt-email-renderer ([5356448](https://github.com/mokkapps/nuxt-email/commit/5356448))

### ❤️ Contributors

- Michael Hoffmann ([@Mokkapps](https://github.com/Mokkapps))
