# Changelog

## v2.0.0-beta.3

[compare changes](https://github.com/peterbud/nuxt-query/compare/v2.0.0-beta.2...v2.0.0-beta.3)

### 🚀 Enhancements

- Implement query status filtering ([bd57efd](https://github.com/peterbud/nuxt-query/commit/bd57efd))
- Add releaseClientAfterRender option to manage server query cache lifecycle ([0967f63](https://github.com/peterbud/nuxt-query/commit/0967f63))

### 🏡 Chore

- Update dependencies ([785c771](https://github.com/peterbud/nuxt-query/commit/785c771))

### ❤️ Contributors

- Peter Budai <peterbudai@hotmail.com>

## v2.0.0-beta.2

### ⚠️ Breaking Changes

- Require Nuxt 4.5+ (Nuxt 4) with the Vite builder. The DevTools panel requires
  Nuxt DevTools 4 and Vite 8.1.5+; Nuxt 5 is not yet a tested support target.
  On older Nuxt, stay on `@peterbud/nuxt-query@1`.
- Replaced the DevTools 3 custom tab with one native Nuxt DevTools 4 dock in
  **Nuxt → Modules**. Nuxt 4 still bundles DevTools 3: follow the
  [upstream upgrade instructions](https://nuxt.com/modules/devtools/upgrading-to-v4) and override that dependency explicitly. Nuxt Query does not install DevTools or modify consumer overrides.
- During the 2.0 beta, 1.x retains npm's `latest` tag; opt into 2.x with
  `npm install @peterbud/nuxt-query@beta`. After stable 2.0,
  maintenance releases will use npm's `legacy` tag, while 2.x uses `latest`.
  The `1.x` branch receives critical bug and security fixes only for six
  months after stable 2.0, without new features or expanded
  compatibility guarantees.

[compare changes](https://github.com/peterbud/nuxt-query/compare/v1.13.0...v2.0.0-beta.2)

### 🚀 Enhancements

- Upgrade Nuxt DevTools to version 4 ([db9fa23](https://github.com/peterbud/nuxt-query/commit/db9fa23))
- Enhance CI workflows by separating type checks and tests ([d85d690](https://github.com/peterbud/nuxt-query/commit/d85d690))

### 🏡 Chore

- Update baseBranchPatterns in renovate configuration ([53f9c4c](https://github.com/peterbud/nuxt-query/commit/53f9c4c))

### ❤️ Contributors

- Peter Budai <peterbudai@hotmail.com>

## v1.13.0

1.13.0 is the next minor release.

**Looking ahead**: Nuxt Query 2.0 will introduce native Nuxt DevTools 4 integration, requiring Nuxt 4.5+. If you’re staying on DevTools 3, the 1.x line will remain available and receive critical fixes on a dedicated maintenance branch. No migration is needed for this release.

[compare changes](https://github.com/peterbud/nuxt-query/compare/v1.12.0...v1.13.0)

### 💅 Refactors

- Simplify proxy configuration for local development ([6a6fa2a](https://github.com/peterbud/nuxt-query/commit/6a6fa2a))
- Optimize cache handling in watchEffect for queries and mutations ([5f265bf](https://github.com/peterbud/nuxt-query/commit/5f265bf))

### 📖 Documentation

- Remove compatibility section from README ([c517146](https://github.com/peterbud/nuxt-query/commit/c517146))

### 📦 Build

- **deps:** Bump fast-uri from 3.1.8 to 3.1.9 ([#208](https://github.com/peterbud/nuxt-query/pull/208))

### 🏡 Chore

- Update dependencies ([36f34ec](https://github.com/peterbud/nuxt-query/commit/36f34ec))
- Update dependencies ([2b4c120](https://github.com/peterbud/nuxt-query/commit/2b4c120))

### 🤖 CI

- Update package rules to include only minor and patch updates ([b180670](https://github.com/peterbud/nuxt-query/commit/b180670))

### ❤️ Contributors

- Peter Budai <peterbudai@hotmail.com>

## v1.12.0

1.12.0 is the next minor release.

[compare changes](https://github.com/peterbud/nuxt-query/compare/v1.11.0...v1.12.0)

### 🚀 Enhancements

- Add payload extraction support ([ce25b6b](https://github.com/peterbud/nuxt-query/commit/ce25b6b))

### 🩹 Fixes

- Ensure hydration occurs only when vueQueryState is not null ([2c23592](https://github.com/peterbud/nuxt-query/commit/2c23592))

### 📖 Documentation

- Simplify README ([31f4e70](https://github.com/peterbud/nuxt-query/commit/31f4e70))

### ❤️ Contributors

- Peter Budai <peterbudai@hotmail.com>

## v1.11.0

[compare changes](https://github.com/peterbud/nuxt-query/compare/v1.10.0...v1.11.0)

### 🩹 Fixes

- Ensure hydration only occurs when vueQueryState is available ([4d90a93](https://github.com/peterbud/nuxt-query/commit/4d90a93))

### 🏡 Chore

- **example:** Update dependencies ([224f5bf](https://github.com/peterbud/nuxt-query/commit/224f5bf))

### ❤️ Contributors

- Peter Budai <peterbudai@hotmail.com>

## v1.10.0

1.10.0 is the next minor release.

[compare changes](https://github.com/peterbud/nuxt-query/compare/v1.9.0...v1.10.0)

### 🚀 Enhancements

- Remove dependency on devtools-ui-kit ([5649666](https://github.com/peterbud/nuxt-query/commit/5649666))

### 🩹 Fixes

- Remove init value ([2514114](https://github.com/peterbud/nuxt-query/commit/2514114))

### 💅 Refactors

- Replace non-working unocss icons ([ec22082](https://github.com/peterbud/nuxt-query/commit/ec22082))

### 📦 Build

- **deps:** Bump actions/checkout in the actions-deps group ([#176](https://github.com/peterbud/nuxt-query/pull/176))

### ❤️ Contributors

- Peter Budai <peterbudai@hotmail.com>

## v1.9.0

1.9.0 is the next minor release.

[compare changes](https://github.com/peterbud/nuxt-query/compare/v1.8.0...v1.9.0)

### 📦 Build

- Transition to pnpm 11 ([e864c6f](https://github.com/peterbud/nuxt-query/commit/e864c6f))
- **deps:** Bump actions/checkout in the actions-deps group ([#160](https://github.com/peterbud/nuxt-query/pull/160))
- **deps:** Bump actions/checkout ([#163](https://github.com/peterbud/nuxt-query/pull/163))

### 🏡 Chore

- Remove the dependency-type groups and use a unified group ([19f39f0](https://github.com/peterbud/nuxt-query/commit/19f39f0))
- Update dependencies ([ed91702](https://github.com/peterbud/nuxt-query/commit/ed91702))
- Dedupe and update @types/node ([b36ed4f](https://github.com/peterbud/nuxt-query/commit/b36ed4f))
- Update dependencies ([fc641f5](https://github.com/peterbud/nuxt-query/commit/fc641f5))
- Fix linting ([186bbc7](https://github.com/peterbud/nuxt-query/commit/186bbc7))
- Updated dependencies ([2584f97](https://github.com/peterbud/nuxt-query/commit/2584f97))
- Specify package manager version in minimal example ([09419a6](https://github.com/peterbud/nuxt-query/commit/09419a6))
- Replace catalog dependencies in minimal example ([25838d1](https://github.com/peterbud/nuxt-query/commit/25838d1))
- Update pnpm-lock.yaml ([756add7](https://github.com/peterbud/nuxt-query/commit/756add7))
- Remove npm configuration from dependabot and add renovate configuration ([d485ba3](https://github.com/peterbud/nuxt-query/commit/d485ba3))

### ❤️ Contributors

- Peter Budai <peterbudai@hotmail.com>

## v1.8.0

1.8.0 is the next minor release.

[compare changes](https://github.com/peterbud/nuxt-query/compare/v1.7.0...v1.8.0)

### 📦 Build

- **deps:** Bump the prod-deps group across 1 directory with 11 updates ([#143](https://github.com/peterbud/nuxt-query/pull/143))
- **deps:** Bump actions/setup-node in the actions-deps group ([#144](https://github.com/peterbud/nuxt-query/pull/144))
- **deps:** Bump actions/setup-node in the actions-deps group ([#146](https://github.com/peterbud/nuxt-query/pull/146))

### 🏡 Chore

- Update dependencies ([8a0ec00](https://github.com/peterbud/nuxt-query/commit/8a0ec00))
- Fix linting ([9e2e0d4](https://github.com/peterbud/nuxt-query/commit/9e2e0d4))

### ❤️ Contributors

- Peter Budai <peterbudai@hotmail.com>

## v1.7.0

1.7.0 is the next minor release.

Added query and mutation cache summary in devtools, plus filter and sorting for queries and mutations.

[compare changes](https://github.com/peterbud/nuxt-query/compare/v1.6.0...v1.7.0)

### 🚀 Enhancements

- Add query and mutation cache summary to devtools ([aee0a08](https://github.com/peterbud/nuxt-query/commit/aee0a08))
- Add filter sorting for queries and mutations ([5685f2c](https://github.com/peterbud/nuxt-query/commit/5685f2c))
- Add new screenshots ([5e4b0e4](https://github.com/peterbud/nuxt-query/commit/5e4b0e4))

### 📦 Build

- **deps:** Bump the prod-deps group with 8 updates ([c9c48bb](https://github.com/peterbud/nuxt-query/commit/c9c48bb))
- **deps:** Bump the prod-deps group with 10 updates ([#139](https://github.com/peterbud/nuxt-query/pull/139))
- Disable peer auto install ([c2f9a79](https://github.com/peterbud/nuxt-query/commit/c2f9a79))

### 🏡 Chore

- Add MIT License ([650c449](https://github.com/peterbud/nuxt-query/commit/650c449))
- Remove override ([4359f23](https://github.com/peterbud/nuxt-query/commit/4359f23))
- Update dependencies ([#138](https://github.com/peterbud/nuxt-query/pull/138))
- Add cooldown settings for dependency updates ([49a41fe](https://github.com/peterbud/nuxt-query/commit/49a41fe))

### ❤️ Contributors

- Peter Budai <peterbudai@hotmail.com>

## v1.6.0

1.5.0 is the next minor release.

[compare changes](https://github.com/peterbud/nuxt-query/compare/v1.5.2...v1.6.0)

### 🩹 Fixes

- Revert pnpm-lock.yaml to working state ([2a6108c](https://github.com/peterbud/nuxt-query/commit/2a6108c))

### 🏡 Chore

- Update dependencies ([575a8ac](https://github.com/peterbud/nuxt-query/commit/575a8ac))
- Update dependencies ([74f6e72](https://github.com/peterbud/nuxt-query/commit/74f6e72))
- Update dependencies ([801ae1a](https://github.com/peterbud/nuxt-query/commit/801ae1a))
- Update dependencies ([5ad57f7](https://github.com/peterbud/nuxt-query/commit/5ad57f7))

### ❤️ Contributors

- Peter Budai <peterbudai@hotmail.com>

## v1.5.2

1.5.2 is a republish to fix catalog references.

[compare changes](https://github.com/peterbud/nuxt-query/compare/v1.5.0...v1.5.2)

### 📦 Build

- Update publish command in release.yml ([b5bb7c2](https://github.com/peterbud/nuxt-query/commit/b5bb7c2))
- **deps:** Bump the prod-deps group with 4 updates ([072101c](https://github.com/peterbud/nuxt-query/commit/072101c))

## v1.5.0

1.5.0 is the next minor release.

[compare changes](https://github.com/peterbud/nuxt-query/compare/v1.4.0...v1.5.0)

### 📦 Build

- Update permissions for release job and simplify corepack setup ([ec9fea6](https://github.com/peterbud/nuxt-query/commit/ec9fea6))
- **deps-dev:** Bump the dev-deps group with 2 updates ([0f4cb67](https://github.com/peterbud/nuxt-query/commit/0f4cb67))
- **deps-dev:** Bump the dev-deps group with 2 updates ([ce5c079](https://github.com/peterbud/nuxt-query/commit/ce5c079))
- **deps:** Bump the prod-deps group with 2 updates ([7f43441](https://github.com/peterbud/nuxt-query/commit/7f43441))
- **deps:** Bump lodash-es from 4.17.22 to 4.17.23 ([f3abf94](https://github.com/peterbud/nuxt-query/commit/f3abf94))
- **deps-dev:** Bump the dev-deps group with 4 updates ([244ed6f](https://github.com/peterbud/nuxt-query/commit/244ed6f))
- **deps:** Bump the prod-deps group with 3 updates ([4df6d30](https://github.com/peterbud/nuxt-query/commit/4df6d30))

### 🏡 Chore

- Implement pnpm catalog ([ed6cf2f](https://github.com/peterbud/nuxt-query/commit/ed6cf2f))

### ❤️ Contributors

- Peter Budai <peterbudai@hotmail.com>

## v1.4.0

1.4.0 is the next minor release.

[compare changes](https://github.com/peterbud/nuxt-query/compare/v1.3.0...v1.4.0)

### 📦 Build

- **deps-dev:** Bump the dev-deps group with 3 updates ([d6ee009](https://github.com/peterbud/nuxt-query/commit/d6ee009))
- **deps:** Bump the prod-deps group with 3 updates ([23f2a61](https://github.com/peterbud/nuxt-query/commit/23f2a61))
- **ci:** Update Node.js version to 24 in CI workflow ([2936339](https://github.com/peterbud/nuxt-query/commit/2936339))
- Add release workflow for versioned tag deployments ([be39454](https://github.com/peterbud/nuxt-query/commit/be39454))
- **deps-dev:** Bump the dev-deps group with 4 updates ([91f6794](https://github.com/peterbud/nuxt-query/commit/91f6794))
- **deps:** Bump @tanstack/vue-query in the prod-deps group ([8139aaf](https://github.com/peterbud/nuxt-query/commit/8139aaf))
- **deps-dev:** Bump the dev-deps group with 5 updates ([ba69350](https://github.com/peterbud/nuxt-query/commit/ba69350))
- **deps:** Bump the prod-deps group with 3 updates ([6958d9e](https://github.com/peterbud/nuxt-query/commit/6958d9e))
- **deps:** Bump vue from 3.5.25 to 3.5.26 in the prod-deps group ([ba7b55b](https://github.com/peterbud/nuxt-query/commit/ba7b55b))
- **deps-dev:** Bump the dev-deps group across 1 directory with 2 updates ([2002aaf](https://github.com/peterbud/nuxt-query/commit/2002aaf))
- **deps-dev:** Bump @unocss/nuxt in the dev-deps group ([bd77e4a](https://github.com/peterbud/nuxt-query/commit/bd77e4a))
- **deps:** Bump @tanstack/vue-query in the prod-deps group ([cf3473e](https://github.com/peterbud/nuxt-query/commit/cf3473e))
- **deps-dev:** Bump the dev-deps group with 2 updates ([a6f7330](https://github.com/peterbud/nuxt-query/commit/a6f7330))
- **deps:** Bump @tanstack/vue-query in the prod-deps group ([705f832](https://github.com/peterbud/nuxt-query/commit/705f832))

### 🏡 Chore

- Update dependencies ([ae8c9c9](https://github.com/peterbud/nuxt-query/commit/ae8c9c9))

### ❤️ Contributors

- Peter Budai <peterbudai@hotmail.com>

## v1.3.0

[compare changes](https://github.com/peterbud/nuxt-query/compare/v1.2.0...v1.2.1)

### 📦 Build

- **deps-dev:** Bump the dev-deps group with 5 updates ([f498b55](https://github.com/peterbud/nuxt-query/commit/f498b55))
- **deps-dev:** Bump the dev-deps group with 2 updates ([1b857ea](https://github.com/peterbud/nuxt-query/commit/1b857ea))
- **deps:** Bump the prod-deps group across 1 directory with 3 updates ([2de91d7](https://github.com/peterbud/nuxt-query/commit/2de91d7))
- **deps:** Bump the prod-deps group with 2 updates ([137a3df](https://github.com/peterbud/nuxt-query/commit/137a3df))
- **deps:** Bump actions/setup-node in the actions-deps group ([84018f9](https://github.com/peterbud/nuxt-query/commit/84018f9))
- **deps-dev:** Bump the dev-deps group across 1 directory with 2 updates ([86ef351](https://github.com/peterbud/nuxt-query/commit/86ef351))
- **deps-dev:** Bump the dev-deps group with 6 updates ([a9885bb](https://github.com/peterbud/nuxt-query/commit/a9885bb))
- **deps:** Bump the prod-deps group with 4 updates ([abfd702](https://github.com/peterbud/nuxt-query/commit/abfd702))
- **deps:** Bump the prod-deps group with 4 updates ([d3f651f](https://github.com/peterbud/nuxt-query/commit/d3f651f))
- **deps-dev:** Bump the dev-deps group across 1 directory with 5 updates ([494584a](https://github.com/peterbud/nuxt-query/commit/494584a))
- **deps-dev:** Bump the dev-deps group with 4 updates ([cd16508](https://github.com/peterbud/nuxt-query/commit/cd16508))
- **deps:** Bump the prod-deps group with 6 updates ([e3ef5e3](https://github.com/peterbud/nuxt-query/commit/e3ef5e3))
- **deps-dev:** Bump the dev-deps group with 4 updates ([ef97572](https://github.com/peterbud/nuxt-query/commit/ef97572))
- **deps:** Bump @tanstack/vue-query in the prod-deps group ([a5399d3](https://github.com/peterbud/nuxt-query/commit/a5399d3))
- **deps:** Bump actions/checkout from 5 to 6 in the actions-deps group ([4a86c65](https://github.com/peterbud/nuxt-query/commit/4a86c65))
- **deps:** Bump vue from 3.5.24 to 3.5.25 in the prod-deps group ([6d67c72](https://github.com/peterbud/nuxt-query/commit/6d67c72))
- **deps-dev:** Bump the dev-deps group with 3 updates ([b821c25](https://github.com/peterbud/nuxt-query/commit/b821c25))

### 🏡 Chore

- Update dependencies in example ([ac31e7e](https://github.com/peterbud/nuxt-query/commit/ac31e7e))

### ❤️ Contributors

- Peter Budai <peterbudai@hotmail.com>

## v1.2.0

[compare changes](https://github.com/peterbud/nuxt-query/compare/v1.1.0...v1.2.0)

### 📦 Build

- **deps-dev:** Bump the dev-deps group with 2 updates ([90b50f4](https://github.com/peterbud/nuxt-query/commit/90b50f4))
- **deps:** Bump the prod-deps group with 2 updates ([4757a4d](https://github.com/peterbud/nuxt-query/commit/4757a4d))
- **deps:** Bump the prod-deps group with 2 updates ([521080a](https://github.com/peterbud/nuxt-query/commit/521080a))
- **deps:** Bump @tanstack/vue-query in the prod-deps group ([b4a082b](https://github.com/peterbud/nuxt-query/commit/b4a082b))
- **deps-dev:** Bump @unocss/nuxt in the dev-deps group ([8cae3e8](https://github.com/peterbud/nuxt-query/commit/8cae3e8))
- **deps:** Bump actions/setup-node in the actions-deps group ([1ba9409](https://github.com/peterbud/nuxt-query/commit/1ba9409))
- **deps:** Bump the prod-deps group with 3 updates ([bf2cbc0](https://github.com/peterbud/nuxt-query/commit/bf2cbc0))
- **deps-dev:** Bump the dev-deps group with 2 updates ([aa3d0fc](https://github.com/peterbud/nuxt-query/commit/aa3d0fc))
- **deps:** Bump the prod-deps group across 1 directory with 5 updates ([9976515](https://github.com/peterbud/nuxt-query/commit/9976515))
- **deps-dev:** Bump the dev-deps group across 1 directory with 3 updates ([dad77ef](https://github.com/peterbud/nuxt-query/commit/dad77ef))
- **deps:** Bump the prod-deps group with 2 updates ([8e00ea3](https://github.com/peterbud/nuxt-query/commit/8e00ea3))
- **deps-dev:** Bump the dev-deps group across 1 directory with 3 updates ([5abc6e4](https://github.com/peterbud/nuxt-query/commit/5abc6e4))
- Update package manager to pnpm@10.17.1 ([a2b4199](https://github.com/peterbud/nuxt-query/commit/a2b4199))

### 🏡 Chore

- **release:** V1.1.0 ([e57d1b0](https://github.com/peterbud/nuxt-query/commit/e57d1b0))
- Update dependencies ([33b309d](https://github.com/peterbud/nuxt-query/commit/33b309d))
- Update dependencies ([0cc30b2](https://github.com/peterbud/nuxt-query/commit/0cc30b2))

### ❤️ Contributors

- Peter Budai <peterbudai@hotmail.com>

## v1.1.0

[compare changes](https://github.com/peterbud/nuxt-query/compare/v1.0.0...v1.1.0)

### 🚀 Enhancements

- Support boolean for autoImports option and update docs ([57ad5a1](https://github.com/peterbud/nuxt-query/commit/57ad5a1))

### 💅 Refactors

- Remove redundant intersection check for autoImports option ([5589b2a](https://github.com/peterbud/nuxt-query/commit/5589b2a))

### 📖 Documentation

- Update README for clarity and add new images ([caa9299](https://github.com/peterbud/nuxt-query/commit/caa9299))

### 📦 Build

- **deps-dev:** Bump the dev-deps group with 8 updates ([bc90018](https://github.com/peterbud/nuxt-query/commit/bc90018))
- **deps:** Bump the prod-deps group across 1 directory with 4 updates ([2d9ac89](https://github.com/peterbud/nuxt-query/commit/2d9ac89))
- **deps-dev:** Bump the dev-deps group with 4 updates ([6fd6c2f](https://github.com/peterbud/nuxt-query/commit/6fd6c2f))
- **deps:** Bump the prod-deps group with 2 updates ([ba2efe7](https://github.com/peterbud/nuxt-query/commit/ba2efe7))
- **deps:** Bump @nuxt/kit from 3.17.7 to 4.0.1 in the prod-deps group ([056b86d](https://github.com/peterbud/nuxt-query/commit/056b86d))
- **deps-dev:** Bump nuxt in the dev-deps group across 1 directory ([3a21214](https://github.com/peterbud/nuxt-query/commit/3a21214))
- **deps-dev:** Bump the dev-deps group with 4 updates ([5cf7ab4](https://github.com/peterbud/nuxt-query/commit/5cf7ab4))
- **deps-dev:** Bump the dev-deps group with 6 updates ([ba0e18d](https://github.com/peterbud/nuxt-query/commit/ba0e18d))
- **deps:** Bump actions/checkout from 4 to 5 in the actions-deps group ([f39308c](https://github.com/peterbud/nuxt-query/commit/f39308c))
- **deps-dev:** Bump the dev-deps group with 6 updates ([cf68a9d](https://github.com/peterbud/nuxt-query/commit/cf68a9d))

### 🏡 Chore

- **release:** V1.0.0 ([d597dcf](https://github.com/peterbud/nuxt-query/commit/d597dcf))
- Update dependencies in the minimal example ([286e5d5](https://github.com/peterbud/nuxt-query/commit/286e5d5))
- Update dependencies ([be300db](https://github.com/peterbud/nuxt-query/commit/be300db))

### ❤️ Contributors

- Peter Budai <peterbudai@hotmail.com>
- Howard Guo ([@toto6038](https://github.com/toto6038))

## v1.0.0

[compare changes](https://github.com/peterbud/nuxt-query/compare/v0.1.2...v1.0.0)

### 📦 Build

- **deps-dev:** Bump the dev-deps group with 3 updates ([6bb0bdb](https://github.com/peterbud/nuxt-query/commit/6bb0bdb))
- **deps:** Bump the prod-deps group with 2 updates ([fdbea7b](https://github.com/peterbud/nuxt-query/commit/fdbea7b))
- **deps-dev:** Bump the dev-deps group with 4 updates ([8521a85](https://github.com/peterbud/nuxt-query/commit/8521a85))
- **deps:** Bump the prod-deps group with 3 updates ([e324bc3](https://github.com/peterbud/nuxt-query/commit/e324bc3))

### 🏡 Chore

- Update dependencies ([d920e74](https://github.com/peterbud/nuxt-query/commit/d920e74))
- Update dependencies ([5663a82](https://github.com/peterbud/nuxt-query/commit/5663a82))

### ❤️ Contributors

- Peter Budai <peterbudai@hotmail.com>

## v0.1.2

[compare changes](https://github.com/peterbud/nuxt-query/compare/v0.1.1...v0.1.2)

### 📦 Build

- **deps-dev:** Bump the dev-deps group with 6 updates ([961c2b0](https://github.com/peterbud/nuxt-query/commit/961c2b0))
- **deps:** Bump the prod-deps group with 2 updates ([a35b8d9](https://github.com/peterbud/nuxt-query/commit/a35b8d9))
- **deps-dev:** Bump the dev-deps group with 5 updates ([7cc66d8](https://github.com/peterbud/nuxt-query/commit/7cc66d8))
- **deps:** Bump the prod-deps group across 1 directory with 4 updates ([366d5e6](https://github.com/peterbud/nuxt-query/commit/366d5e6))
- **deps-dev:** Bump the dev-deps group with 7 updates ([4bcb834](https://github.com/peterbud/nuxt-query/commit/4bcb834))
- **deps-dev:** Bump the dev-deps group with 5 updates ([7cb38e9](https://github.com/peterbud/nuxt-query/commit/7cb38e9))
- **deps:** Bump the prod-deps group with 3 updates ([1ecfdb7](https://github.com/peterbud/nuxt-query/commit/1ecfdb7))
- **deps-dev:** Bump the dev-deps group with 4 updates ([4c79428](https://github.com/peterbud/nuxt-query/commit/4c79428))
- **deps:** Bump @tanstack/vue-query in the prod-deps group ([bcd4b78](https://github.com/peterbud/nuxt-query/commit/bcd4b78))

### 🏡 Chore

- **examples:** Update dependencies ([4bffca3](https://github.com/peterbud/nuxt-query/commit/4bffca3))

### ❤️ Contributors

- Peter Budai <peterbudai@hotmail.com>

## v0.1.1

[compare changes](https://github.com/peterbud/nuxt-query/compare/v0.0.6...v0.1.1)

### 🚀 Enhancements

- Add suspense handling to examples ([8ab82dc](https://github.com/peterbud/nuxt-query/commit/8ab82dc))
- Add MutationCache base ([a2aa6e5](https://github.com/peterbud/nuxt-query/commit/a2aa6e5))
- Update MutationListItem styling and enhance mutation details display ([d61c1af](https://github.com/peterbud/nuxt-query/commit/d61c1af))

### 📦 Build

- **deps-dev:** Bump nuxt from 3.16.1 to 3.16.2 in the dev-deps group ([94000a6](https://github.com/peterbud/nuxt-query/commit/94000a6))
- **deps:** Bump @tanstack/vue-query in the prod-deps group ([288bc7a](https://github.com/peterbud/nuxt-query/commit/288bc7a))
- **deps-dev:** Bump the dev-deps group with 4 updates ([02b4a2b](https://github.com/peterbud/nuxt-query/commit/02b4a2b))
- **deps:** Bump the prod-deps group with 3 updates ([e45b5ad](https://github.com/peterbud/nuxt-query/commit/e45b5ad))
- **deps:** Bump @tanstack/vue-query in the prod-deps group ([3b51520](https://github.com/peterbud/nuxt-query/commit/3b51520))
- **deps-dev:** Bump the dev-deps group with 3 updates ([e34a9c2](https://github.com/peterbud/nuxt-query/commit/e34a9c2))
- **deps-dev:** Bump the dev-deps group with 4 updates ([04ef4ee](https://github.com/peterbud/nuxt-query/commit/04ef4ee))
- **deps:** Bump the prod-deps group with 2 updates ([53e0e44](https://github.com/peterbud/nuxt-query/commit/53e0e44))

### 🏡 Chore

- Update dependencies ([a22aa0a](https://github.com/peterbud/nuxt-query/commit/a22aa0a))

### ❤️ Contributors

- Peter Budai <peterbudai@hotmail.com>

## v0.0.6

[compare changes](https://github.com/peterbud/nuxt-query/compare/v0.0.5...v0.0.6)

### 🚀 Enhancements

- Add minimal Nuxt example with nuxt-query ([bdfcbe3](https://github.com/peterbud/nuxt-query/commit/bdfcbe3))

### 💅 Refactors

- Remove logging from nuxt-query module setup ([cd29782](https://github.com/peterbud/nuxt-query/commit/cd29782))

### 📖 Documentation

- Add guidance for reporting bugs with minimal reproduction examples ([7015063](https://github.com/peterbud/nuxt-query/commit/7015063))

### 📦 Build

- **deps:** Bump splitpanes from 4.0.0 to 4.0.2 ([543fd4e](https://github.com/peterbud/nuxt-query/commit/543fd4e))
- **deps-dev:** Bump @nuxt/eslint-config from 1.1.0 to 1.2.0 ([4fb04f0](https://github.com/peterbud/nuxt-query/commit/4fb04f0))
- **deps-dev:** Bump @nuxt/test-utils from 3.17.1 to 3.17.2 ([26581e3](https://github.com/peterbud/nuxt-query/commit/26581e3))
- **deps:** Bump @tanstack/vue-query from 5.67.1 to 5.67.2 ([9c0efc1](https://github.com/peterbud/nuxt-query/commit/9c0efc1))
- **deps-dev:** Bump eslint from 9.21.0 to 9.22.0 ([52659af](https://github.com/peterbud/nuxt-query/commit/52659af))
- **deps-dev:** Bump the dev-deps group with 2 updates ([b40c9f6](https://github.com/peterbud/nuxt-query/commit/b40c9f6))
- **deps:** Bump the prod-deps group across 1 directory with 3 updates ([a1937f7](https://github.com/peterbud/nuxt-query/commit/a1937f7))
- **deps-dev:** Bump the dev-deps group with 2 updates ([933d9a3](https://github.com/peterbud/nuxt-query/commit/933d9a3))
- **deps:** Bump the prod-deps group with 2 updates ([9aa1568](https://github.com/peterbud/nuxt-query/commit/9aa1568))
- **deps-dev:** Bump the dev-deps group with 5 updates ([93e90ca](https://github.com/peterbud/nuxt-query/commit/93e90ca))
- **deps:** Bump the prod-deps group with 4 updates ([8c06ce4](https://github.com/peterbud/nuxt-query/commit/8c06ce4))
- **deps:** Bump the prod-deps group with 3 updates ([c450488](https://github.com/peterbud/nuxt-query/commit/c450488))
- **deps-dev:** Bump the dev-deps group across 1 directory with 3 updates ([a705673](https://github.com/peterbud/nuxt-query/commit/a705673))

### 🏡 Chore

- **ci:** Add dependabot dependency groups for actions, dev, and prod ([432833a](https://github.com/peterbud/nuxt-query/commit/432833a))
- Dedupe ([4f4e202](https://github.com/peterbud/nuxt-query/commit/4f4e202))

### ❤️ Contributors

- Peter Budai <peterbudai@hotmail.com>

## v0.0.5

[compare changes](https://github.com/peterbud/nuxt-query/compare/v0.0.4...v0.0.5)

### 🩹 Fixes

- Add truncation to query key in QueryListItem ([6eb9c87](https://github.com/peterbud/nuxt-query/commit/6eb9c87))
- Change package ecosystem for Dependabot ([06175fa](https://github.com/peterbud/nuxt-query/commit/06175fa))
- Exclude 'meta' and private keys from query options ([7ca86de](https://github.com/peterbud/nuxt-query/commit/7ca86de))
- Update build script to include preparation step ([321b709](https://github.com/peterbud/nuxt-query/commit/321b709))

### 📦 Build

- **deps-dev:** Bump @unocss/nuxt from 65.5.0 to 66.0.0 ([77a0342](https://github.com/peterbud/nuxt-query/commit/77a0342))
- **deps-dev:** Bump vitest from 3.0.7 to 3.0.8 ([57dc06d](https://github.com/peterbud/nuxt-query/commit/57dc06d))
- **deps:** Bump splitpanes from 3.1.8 to 4.0.0 ([36062b5](https://github.com/peterbud/nuxt-query/commit/36062b5))
- **deps-dev:** Bump changelogen from 0.5.7 to 0.6.1 ([9a412ab](https://github.com/peterbud/nuxt-query/commit/9a412ab))

### 🏡 Chore

- Update dependencies to latest versions ([edd5f89](https://github.com/peterbud/nuxt-query/commit/edd5f89))
- Add Dependabot configuration for weekly updates ([50bdf23](https://github.com/peterbud/nuxt-query/commit/50bdf23))

### ❤️ Contributors

- Peter Budai <peterbudai@hotmail.com>

## v0.0.4

[compare changes](https://github.com/peterbud/nuxt-query/compare/v0.0.3...v0.0.4)

### 🚀 Enhancements

- Add restore and loading triggers function to DevTools actions ([2d9c8ff](https://github.com/peterbud/nuxt-query/commit/2d9c8ff))
- Handle updates in observers ([17b667c](https://github.com/peterbud/nuxt-query/commit/17b667c))

### 📖 Documentation

- Update README to reflect correct package name ([ca8a5d6](https://github.com/peterbud/nuxt-query/commit/ca8a5d6))

### ❤️ Contributors

- Peter Budai <peterbudai@hotmail.com>

## v0.0.3

[compare changes](https://github.com/peterbud/nuxt-query/compare/v0.0.1...v0.0.3)

### 🚀 Enhancements

- Rename package to @peterbud/nuxt-query ([9d00f5c](https://github.com/peterbud/nuxt-query/commit/9d00f5c))
- Add publishConfig for public access in package.json ([6835619](https://github.com/peterbud/nuxt-query/commit/6835619))

### 🏡 Chore

- **release:** V0.0.2 ([06a2fce](https://github.com/peterbud/nuxt-query/commit/06a2fce))

### ❤️ Contributors

- Peter Budai <peterbudai@hotmail.com>

## v0.0.2

[compare changes](https://github.com/peterbud/nuxt-query/compare/v0.0.1...v0.0.2)

### 🚀 Enhancements

- Rename package to @peterbud/nuxt-query ([9d00f5c](https://github.com/peterbud/nuxt-query/commit/9d00f5c))

### ❤️ Contributors

- Peter Budai <peterbudai@hotmail.com>

## v0.0.1


### 🚀 Enhancements

- Add initial configuration and components ([010b981](https://github.com/peterbud/nuxt-query/commit/010b981))
- Implement QueryListItem component add basic query display ([632a61c](https://github.com/peterbud/nuxt-query/commit/632a61c))
- Add query client options to module ([bbaa55a](https://github.com/peterbud/nuxt-query/commit/bbaa55a))
- Add more Vue QUery state information ([3e09912](https://github.com/peterbud/nuxt-query/commit/3e09912))
- Enable using hooks for defining complex QueryClient, improved query display ([ca1b0ea](https://github.com/peterbud/nuxt-query/commit/ca1b0ea))
- Improve query change handling ([0fadcfc](https://github.com/peterbud/nuxt-query/commit/0fadcfc))
- Implement user selection and posts fetching in playground ([5a85bb4](https://github.com/peterbud/nuxt-query/commit/5a85bb4))
- Integrate vue-json-pretty for query data visualization ([37a7200](https://github.com/peterbud/nuxt-query/commit/37a7200))
- Add logging for module setup ([a922363](https://github.com/peterbud/nuxt-query/commit/a922363))
- Add mutation functionality to playground ([a7e7b60](https://github.com/peterbud/nuxt-query/commit/a7e7b60))
- Enhance query status display with color coding ([55775fa](https://github.com/peterbud/nuxt-query/commit/55775fa))
- Add meta information display to selected query ([fbdbda0](https://github.com/peterbud/nuxt-query/commit/fbdbda0))
- Update build scripts with client generation and release process ([1bf9f80](https://github.com/peterbud/nuxt-query/commit/1bf9f80))
- Add action buttons for refetch, invalidate, and reset in query overview ([60611c4](https://github.com/peterbud/nuxt-query/commit/60611c4))
- Add  options display for selected query and trigger error ([01f1463](https://github.com/peterbud/nuxt-query/commit/01f1463))
- Update README and enhance Vue Query page styling ([1281028](https://github.com/peterbud/nuxt-query/commit/1281028))
- Add image for Nuxt DevTools in README ([72dad68](https://github.com/peterbud/nuxt-query/commit/72dad68))
- Update package description and add keywords in package.json ([1a2763d](https://github.com/peterbud/nuxt-query/commit/1a2763d))

### 🩹 Fixes

- Change default autoImports ([ff3e54d](https://github.com/peterbud/nuxt-query/commit/ff3e54d))
- Update TypeScript version and add sirv dependency ([7f8d825](https://github.com/peterbud/nuxt-query/commit/7f8d825))
- Update package links in README to reflect new namespace ([320f327](https://github.com/peterbud/nuxt-query/commit/320f327))
- Update CI workflow to use 'pnpm build' ([3db01f2](https://github.com/peterbud/nuxt-query/commit/3db01f2))

### 💅 Refactors

- Simplify QueryListItem component and update query state handling ([273df47](https://github.com/peterbud/nuxt-query/commit/273df47))
- Clean up unused code and add query filtering logic ([8975473](https://github.com/peterbud/nuxt-query/commit/8975473))

### 📖 Documentation

- Update README ([0f9aa18](https://github.com/peterbud/nuxt-query/commit/0f9aa18))
- Update README for module installation and configuration instructions ([3a64182](https://github.com/peterbud/nuxt-query/commit/3a64182))
- Update installation command in README and add @tanstack/vue-query dependency ([36d34d0](https://github.com/peterbud/nuxt-query/commit/36d34d0))
- Enhance README with updated feature descriptions and installation options ([e01f624](https://github.com/peterbud/nuxt-query/commit/e01f624))

### 📦 Build

- Upgrade to latest module-builder and drop cjs support ([920e3e3](https://github.com/peterbud/nuxt-query/commit/920e3e3))

### 🏡 Chore

- Initialize Nuxt Query module with basic setup and configurations ([142d8d4](https://github.com/peterbud/nuxt-query/commit/142d8d4))
- Update package.json with new version, description, and repository details ([f7526dd](https://github.com/peterbud/nuxt-query/commit/f7526dd))

### 🤖 CI

- Update CI workflow with simplified build steps ([42b3200](https://github.com/peterbud/nuxt-query/commit/42b3200))
- Add testing step to CI workflow ([15dc4dd](https://github.com/peterbud/nuxt-query/commit/15dc4dd))
- Use latest corepack ([82aea9b](https://github.com/peterbud/nuxt-query/commit/82aea9b))
- Switch corepack installation from pnpm to npm ([0595020](https://github.com/peterbud/nuxt-query/commit/0595020))
- Set package manager to pnpm@10.2.0 ([3cfcffa](https://github.com/peterbud/nuxt-query/commit/3cfcffa))
- Add matrix strategy for cross-platform CI runs ([3b36359](https://github.com/peterbud/nuxt-query/commit/3b36359))
- Force install latest corepack version ([93067b5](https://github.com/peterbud/nuxt-query/commit/93067b5))

### ❤️ Contributors

- Peter Budai <peterbudai@hotmail.com>

