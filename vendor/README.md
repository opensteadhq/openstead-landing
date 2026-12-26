# Instatus SDK

`instatus-otel-0.2.0.tgz` is built from [Instatus upstream commit 1b043a1](https://github.com/instatushq/otel/commit/1b043a132f13db67f2107316a04882e12e6e9514) using the upstream JavaScript package's `npm ci`, `npm run build` and `npm pack --ignore-scripts`. The published 0.1.0 package does not include the documented framework RUM adapters. The upstream MIT license is included in the package. Switch to the registry release once 0.2.0 is published.

Relative imports in generated TypeScript declarations were normalized to include .js extensions for NodeNext resolution. The bundled Next.js adapter uses explicit `.js` extensions for its Next.js imports so Node can resolve both modules when the adapter is imported directly in Node. Both Next.js apps transpile the SDK so its client adapter uses the same React renderer during prerendering.

## Deployment

Set the private `INSTATUS_API_KEY` in the server and build secret environments. Use the full Git SHA as `NEXT_PUBLIC_COMMIT_SHA` during the frontend build and `GIT_SHA` at runtime if the host does not provide its commit environment variable.

Run `bash scripts/instatus.sh deploy openstead-landing openstead-docs` after the corresponding release passes its deployment health check. Pass only the service names that were deployed together.
