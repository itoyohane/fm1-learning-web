(() => {
  window.FM1Firmwares = Object.freeze({
    felucca: Object.freeze({
      id: 'felucca', labels: { zh: 'Felucca', en: 'Felucca' }, badge: 'Felucca v1.8.4',
      baselines: { zh: '内容基线：Felucca v1.8.4', en: 'Content baseline: Felucca v1.8.4' },
      sourceLabels: { zh: 'Felucca 项目仓库', en: 'Felucca on GitHub' }, sourceUrl: 'https://github.com/hugelton/Felucca',
      sourceIcon: 'github', showPageSources: true,
      locales: window.FeluccaLocales,
      suggestions: ['quick-start/first-sound', 'controls/gestures', 'live-recording/record', 'saving/save-project', 'shortcuts/buttons'],
    }),
    sloop: Object.freeze({
      id: 'sloop', labels: { zh: 'SLOOP', en: 'SLOOP' }, badge: 'SLOOP 2.8.5',
      baselines: { zh: '内容基线：SLOOP 2.8.5', en: 'Content baseline: SLOOP 2.8.5' },
      sourceLabels: { zh: 'SLOOP 项目仓库', en: 'SLOOP on GitHub' }, sourceUrl: 'https://github.com/isod89/sloop-fm1',
      sourceIcon: 'github', showPageSources: true,
      locales: window.FM1SloopLocales,
      suggestions: ['quick-start/first-loop', 'controls/gestures', 'live-recording/record', 'saving/save-project', 'shortcuts/buttons'],
    }),
    skiff: Object.freeze({
      id: 'skiff', labels: { zh: 'SKIFF', en: 'SKIFF' }, badge: 'SKIFF 2.7.2',
      baselines: { zh: '内容基线：SKIFF 2.7.2', en: 'Content baseline: SKIFF 2.7.2' },
      sourceLabels: { zh: 'SKIFF 项目仓库', en: 'SKIFF on GitHub' }, sourceUrl: 'https://github.com/illuminus5/skiff',
      sourceIcon: 'github', showPageSources: true,
      locales: window.FM1SkiffLocales,
      suggestions: ['quick-start/', 'controls/', 'saving/', 'shortcuts/'],
    }),
    jiant: Object.freeze({
      id: 'jiant', labels: { zh: 'JIANT', en: 'JIANT' }, badge: 'JIANT V10.8.78',
      baselines: { zh: '内容基线：JIANT V10.8.78', en: 'Content baseline: JIANT V10.8.78' },
      sourceLabels: { zh: 'JIANT 项目仓库', en: 'JIANT on GitHub' }, sourceUrl: 'https://github.com/juanjiant-bit/JIANT',
      sourceIcon: 'github', showPageSources: true,
      locales: window.FM1JiantLocales,
      suggestions: ['quick-start/first-beat', 'sequencer/step-edit', 'songs/jam', 'saving/backup', 'installation/install-path'],
    }),
    official: Object.freeze({
      id: 'official', labels: { zh: '官方固件', en: 'Official firmware' }, badge: 'FM-1 V16',
      baselines: { zh: '内容基线：官方 V16', en: 'Content baseline: stock V16' },
      sourceLabels: { zh: 'M-VAVE FM-1 产品页', en: 'M-VAVE FM-1 product page' }, sourceUrl: 'https://www.m-vave.com/product?id=fm-1',
      sourceIcon: 'official', sourceIconUrl: 'https://www.m-vave.com/images/logo.webp', showPageSources: false,
      locales: window.FM1OfficialLocales,
      suggestions: ['quick-start/first-sound', 'controls/knobs', 'step-recording/record', 'saving/save-preset', 'shortcuts/buttons'],
    }),
  });
})();
