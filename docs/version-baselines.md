# Firmware baselines checked on 2026-12-02

“Latest” here means the latest published non-draft, non-prerelease GitHub release at the check time, or the manufacturer’s current stock download. It does not mean the mutable main branch. No firmware was flashed or exercised on hardware.

| Guide | Current release | Release date | Fixed code revision / primary evidence |
| --- | --- | --- | --- |
| Felucca | [v1.8.4](https://github.com/hugelton/Felucca/releases/tag/v1.8.4) | 2026-11-27 | `a099e112dafc1654127ad5c9e560257dd0d31159`; [coverage](felucca-fact-check.md) |
| SLOOP | [v2.8.5](https://github.com/isod89/sloop-fm1/releases/tag/v2.8.5) | 2026-11-04 | `bac9c05ea7627449405aa10e48da21d75b6c8c56`; [coverage](sloop-source.md) |
| SKIFF | [v2.7.2](https://github.com/illuminus5/skiff/releases/tag/v2.7.2) | 2026-11-25 | `392c1dfab4d8d2700e0d24f1ef61cc071d2529ab`; [coverage](skiff-source.md) |
| JIANT | [V10.8.78 public](https://github.com/juanjiant-bit/JIANT) | 2026-12-01 | `1ec5adede77ab151e34302240f7380b1832021c6`; [coverage](jiant-source.md) |
| Official stock | [V16](https://www.m-vave.com/appdownload) | 2026-10-21 | [Official 016 announcement](https://forum.m-vave.com/topic/23), prepared 2026-10-20; [scope and gaps](official-manual-source.md) |

The Felucca, SLOOP and SKIFF GitHub `/releases/latest` API responses were checked during integration and reported `draft: false` and `prerelease: false`. JIANT does not use GitHub releases for its public firmware channel; its README and `web/PUBLIC_RELEASE.json` identify V10.8.78 as public. SLOOP’s own documentation still describes the project as beta; release-channel labels are not a stability guarantee.

## Scope

- Both Chinese and English versions retain matching chapter/section identifiers and firmware-specific search indexes. Existing destinations are preserved while new detail sections are added.
- Open-firmware evidence includes release documents, input dispatch/quick layers, parameter declarations, recording/sequencing, project/storage, MIDI/audio and applicable engine source. Each firmware’s source note documents conflicts and exceptions.
- Stock V16 is distinct from the separately published FM1 Open project. A closed-source stock input implementation was not obtained. The hosted 31-page PDF still describes older capacities and mappings; V16 release notes supersede those claims.
- SKIFF means `illuminus5/skiff`, the six-track groovebox firmware. It is not `chancehouston/skiff-fm1`, a separate research/practice project. FM-1 images and SMK-37 images are not interchangeable.
- JIANT's public firmware channel is maintained separately from its mutable development branch. On the check date, V10.8.78 was public and V10.8.76 remained available as Classic. Pin the tutorial to the public source revision above.
- Tutorial detail includes page/state preconditions, gestures, parameter effects, persistence and undo/cancel paths when established. Unpublished mappings, optional compile-time features and unverified cross-firmware migration are marked explicitly rather than filled with guesses.

## Validation boundaries

Content/route/search/static-build checks can establish language parity, valid destinations, included assets, source references and regression coverage. They do not establish physical-button behavior, storage durability on every flash chip, sound quality or complete visual/browser correctness. Flashing and installation were not performed.

## Integrated tutorial size

Both languages provide complete chapters with matching section identifiers. Felucca: 22/128; SLOOP: 18/86; SKIFF: 34/110; JIANT: 16/46; stock: 16/57 (chapters/sections). All previous Chinese/English chapter and section identifiers were compared against the pre-update checkout and retained.
