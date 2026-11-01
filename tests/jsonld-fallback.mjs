import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';
import ts from 'typescript';

// Exercise the actual component's effect without a browser or Firebase setup.
const source = await fs.readFile(new URL('../src/components/JsonLd.tsx', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
});
let cases = 0;
for (const locale of [null, 'en', 'fa']) {
  for (const phase of ['counting', 'celebrating', 'dormant']) {
    for (const existing of [false, true]) {
      const scripts = [];
      let cleanup;
      const canonical = `https://norouz.akhave.in/${locale ? `${locale}/` : ''}2027/`;
      const exports = {};
      const document = {
        createElement: () => ({}),
        head: {
          querySelector: () => existing ? {} : null,
          appendChild: (script) => scripts.push(script),
          removeChild: (script) => scripts.splice(scripts.indexOf(script), 1),
        },
      };
      const dependencies = {
        react: { useEffect: (effect) => { cleanup = effect(); } },
        '../utils/persianYear': { getShamsiYear: () => 1406 },
        '../utils/persian': { toPersianNumerals: (value) => String(value) },
        '../utils/siteRoutes': {
          getSiteRouteInfo: () => ({ pageKind: 'year', locale, year: 2027 }),
          buildAbsoluteSiteUrl: () => canonical,
          resolveSeoLocale: () => locale === 'en' ? 'en' : 'fa',
        },
      };
      vm.runInNewContext(outputText, {
        exports, document,
        require: (name) => {
          assert.ok(dependencies[name], `Unexpected dependency: ${name}`);
          return dependencies[name];
        },
      });
      exports.JsonLd({ phase, target: new Date('2027-03-20T20:24:18Z'), year: 2027 });
      assert.equal(scripts.length, existing ? 0 : 1, 'Preserve existing server metadata');
      if (!existing) {
        assert.equal(scripts[0].type, 'application/ld+json');
        const data = JSON.parse(scripts[0].textContent);
        assert.deepEqual(data['@graph'].map((node) => node['@type']), ['WebSite', 'WebPage', 'FAQPage']);
        assert.equal(data['@graph'][1].url, canonical);
        assert.equal(data['@graph'][1].inLanguage, locale === 'en' ? 'en' : 'fa');
        assert.doesNotMatch(scripts[0].textContent, /VirtualLocation|OnlineEventAttendanceMode|"offers"|"organizer"|"eventStatus"/);
        cleanup();
        assert.equal(scripts.length, 0, 'Effect removes only its own script');
      }
      cases++;
    }
  }
}
console.log(`JSON-LD fallback: ${cases} locale/phase/existing-metadata cases passed`);
