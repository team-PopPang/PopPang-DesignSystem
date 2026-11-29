import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { generateComponentCss } from '../src/generators/component-css.mjs';
import { generateComponentsJson } from '../src/generators/components-json.mjs';
import { generateCss } from '../src/generators/css.mjs';
import { generateJson } from '../src/generators/json.mjs';
import { generateKotlin } from '../src/generators/kotlin.mjs';
import { generateReactNative } from '../src/generators/react-native.mjs';
import { generateSwift } from '../src/generators/swift.mjs';
import { generateTailwindTheme } from '../src/generators/tailwind.mjs';
import { loadComponents } from '../src/model/component.mjs';
import { loadSet } from '../src/model/load.mjs';
import { validateSet } from '../src/model/validate.mjs';

// 원천(tokens/app · tokens/web, components/app · components/web)과 package.json version으로 dist 파일 8개의 내용을 만든다.
// components/가 없으면 컴포넌트 파일 두 개는 만들지 않는다(토큰 파일 6개).
// 검사 오류가 있으면 files 없이 errors만 돌려준다.
export function build(root) {
  const version = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8')).version;
  const app = loadSet(path.join(root, 'tokens/app/'), 'app');
  const web = loadSet(path.join(root, 'tokens/web/'), 'web');
  const errors = [...validateSet(app).map((e) => ({ ...e, set: 'app' })), ...validateSet(web).map((e) => ({ ...e, set: 'web' }))];
  const hasComponents = existsSync(path.join(root, 'components'));
  const components = hasComponents ? loadComponents(root) : null;
  if (components) errors.push(...components.errors.map((e) => ({ ...e, set: 'components' })));
  if (errors.length) return { errors };
  return {
    errors: [],
    files: {
      'dist/ios/PPTokens.swift': generateSwift(app, { version }),
      'dist/android/PPTokens.kt': generateKotlin(app, { version }),
      'dist/react-native/tokens.ts': generateReactNative(app, { version }),
      'dist/web/poppang-tokens.css': generateCss(web, { version }),
      'dist/web/poppang-tailwind4-theme.css': generateTailwindTheme(web, { version }),
      'dist/json/tokens.json': generateJson({ app, web }, { version }),
      ...(components && {
        'dist/json/components.json': generateComponentsJson(components, { version }),
        'dist/web/poppang-components.css': generateComponentCss(components, { version }),
      }),
    },
  };
}

export const rootFromArgs = () => path.resolve(process.argv[2] ?? path.join(path.dirname(new URL(import.meta.url).pathname), '..'));

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = rootFromArgs();
  const { errors, files } = build(root);
  if (errors.length) {
    for (const e of errors) console.error(`${e.set} ${e.code} ${e.id}: ${e.message}`);
    console.error(`원천 검사 실패 ${errors.length}건. dist를 쓰지 않았어요.`);
    process.exit(1);
  }
  for (const [rel, content] of Object.entries(files)) {
    const out = path.join(root, rel);
    mkdirSync(path.dirname(out), { recursive: true });
    writeFileSync(out, content);
    console.log(`만듦 ${rel}`);
  }
}
