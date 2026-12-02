// 依存関係のルール
// レイヤ構成（apps/<app>/src 配下）:
//   domain         → domain のみ
//   application    → domain, application
//   infrastructure → domain, application, infrastructure
//   presentation   → application, presentation
//   main.ts        → すべて（composition root）
// path は正規表現。$1 は from で捕まえたアプリ名を指す。

const APP_SRC = "^apps/([^/]+)/src/";
const TEST_FILE = "\\.test\\.ts$";
const NPM_TYPES = [
  "npm",
  "npm-dev",
  "npm-optional",
  "npm-peer",
  "npm-bundled",
  "npm-no-pkg",
  "npm-unknown",
];

/** @type {import('dependency-cruiser').IConfiguration} */
export default {
  forbidden: [
    {
      name: "no-circular",
      severity: "error",
      comment: "循環依存を禁止する",
      from: {},
      to: { circular: true },
    },
    {
      name: "not-to-unresolvable",
      severity: "error",
      comment: "解決できない import を禁止する",
      from: {},
      to: { couldNotResolve: true },
    },
    {
      name: "no-cross-app",
      severity: "error",
      comment: "サービス間でコードを直接 import しない",
      from: { path: "^apps/([^/]+)/" },
      to: { path: "^apps/", pathNot: "^apps/$1/" },
    },
    {
      name: "domain-only-to-domain",
      severity: "error",
      comment: "domain は domain 以外のコードに依存しない",
      from: { path: `${APP_SRC}domain/` },
      to: { path: "^(apps|packages)/", pathNot: "^apps/$1/src/domain/" },
    },
    {
      name: "domain-application-no-external",
      severity: "error",
      comment:
        "domain と application は npm パッケージと Node.js 組み込みモジュールに依存しない（テストを除く）",
      from: { path: `${APP_SRC}(domain|application)/`, pathNot: TEST_FILE },
      to: { dependencyTypes: [...NPM_TYPES, "core"] },
    },
    {
      name: "application-not-to-outer",
      severity: "error",
      comment: "application は infrastructure・presentation・main に依存しない",
      from: { path: `${APP_SRC}application/` },
      to: { path: `^apps/$1/src/(infrastructure/|presentation/|main\\.ts$)` },
    },
    {
      name: "infrastructure-not-to-outer",
      severity: "error",
      comment: "infrastructure は presentation・main に依存しない",
      from: { path: `${APP_SRC}infrastructure/` },
      to: { path: `^apps/$1/src/(presentation/|main\\.ts$)` },
    },
    {
      name: "presentation-only-to-application",
      severity: "error",
      comment:
        "presentation は domain・infrastructure・main に依存しない（application の DTO を経由する）",
      from: { path: `${APP_SRC}presentation/` },
      to: { path: `^apps/$1/src/(domain/|infrastructure/|main\\.ts$)` },
    },
  ],
  options: {
    doNotFollow: { path: "node_modules" },
    tsPreCompilationDeps: true,
    // ルートの package.json の依存（devDependencies など）もあわせて判定する
    combinedDependencies: true,
    enhancedResolveOptions: {
      exportsFields: ["exports"],
      conditionNames: ["import", "require", "node", "default", "types"],
    },
  },
};
