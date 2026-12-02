# Official FM-1 source baseline

## Current guide: V16 (checked 2026-12-02)

The current tutorial targets **stock V16**, released 2026-10-21. Primary evidence is the [manufacturer download index](https://www.m-vave.com/appdownload) and the [manufacturer’s 016 release announcement](https://forum.m-vave.com/topic/23), prepared 2026-10-20. This is the closed factory firmware, not the distinct [FM1 Open project](https://github.com/m-vave/fm1_open). No stock-V16 input source was obtained; the guide does not claim source-code verification for it.

The [manufacturer-hosted PDF](https://manualf.oss-cn-hongkong.aliyuncs.com/manual/MIDI-KEYBOARD/FM-1-manual.pdf) was freshly opened and its parameter tables inspected. It still describes 12-note polyphony, 16-step patterns and sequential Chain. Thus its old UI mappings do not establish V16 behavior even though the release announcement says the manual was updated. Basic FM operator/ENV/LFO/ARP content is retained from the older manual where not superseded. Original document dates and page references are kept distinct from firmware versions.

| V16 release topic | Implemented tutorial destinations |
| --- | --- |
| Eight independent parts, shared 20-note pool, fine tune, layering/channel routing | quick-start, presets, multitimbral, settings |
| 16 patterns of 64 steps; eight-row/eight-column arrangement, queued changes and recording-cell constraints | step-recording, arrangement |
| ALGORITHM step/end selection, selected-step start and ratchets | controls, step-recording |
| Independent 128-group shared stereo FX library; name, order and save scope | effects, saving |
| FX CC70–93 replacing CC0–23; CC7/11/121, external ARP and LED notes | midi |
| PRESETS target selection, quick controls, three-second popup; five GLOBE main pages | controls, presets, settings |
| ALL/Globe/Preset/Pattern, save failures, More Unsaved, bank export/import and excluded data | saving, troubleshooting |
| USB recording and Loopback, Panic, RGB/backlight controls | controls, midi, settings |

### Explicit evidence gaps

- The release does not give the exact arrangement-view entry gesture, every revised K1–K4 mapping, column-advance details, complete save-menu tap/hold mapping, or each individual FX CC’s parameter order/range. Those are explicitly identified in the guide. No shortcut is invented to close the gap.
- USB recording/Loopback is confirmed; sample rate, bit depth and platform-driver requirements were not freshly established.
- Bank Export is standard DX7 sound data only. It excludes extra ENV, shared FX, part setup, patterns, arrangement and global settings. No complete-device backup command is claimed.
- The older PDF’s simple automatic persistence, fixed GLO page numbers, PRESETS-disabled-in-SEQ and SELECT step-movement rules are replaced, not retained as V16 instructions.
- The [official flash compatibility notice](https://forum.m-vave.com/topic/89) distinguishes chip IDs 0x856014 and 0xB36014 and says boot/play/SAVED alone cannot prove durable writes in older third-party builds. Cross-firmware restoration compatibility remains specific to the installer and firmware version.
- No device was connected, flashed or exercised; real hardware behavior is not certified by content tests.

## Historical supplied PDF (not a V16 operating-layout reference)

The stock-firmware guide is independently written from the user-supplied `../FM-1-manual.pdf`. The PDF is not redistributed in this repository.

- Device: M-VAVE FM-1.
- Manual revision: **2026-08-10**, printed on PDF page 30. This is not a firmware version.
- File: 31 pages; 1,033,110 bytes.
- SHA-256: `9ca4e9d69138ed3d3c266184498acb670939b290975839b8505309f296c1f993`.
- Rechecked: 2026-10-28. Detailed findings: [other-guides-fact-check.md](other-guides-fact-check.md).

References in `src/content-official.js` use PDF file page numbers, rather than printed footer numbers. The English body is on pages 2–15 and the Chinese body on pages 18–30.

| Topic | Chinese PDF pages | English PDF pages |
| --- | --- | --- |
| Knobs, octave, presets | 18–19 | 2–3 |
| Parameter tables | 20–22 | 4–6 |
| Effects and reordering | 20, 22–23 | 4–5, 7 |
| Envelope and LFO | 21, 23 | 5, 7–8 |
| Operator editing and keyboard functions | 21, 23–24, 28 | 5–6, 8–9, 13 |
| Device global settings | 22, 24 | 6, 9 |
| HOME, saving, bank import | 25 | 9–10 |
| Arpeggiator | 22, 25–26 | 6, 10 |
| Sequencer and transport | 22, 26–27 | 6, 10–12 |
| MIDI | 29 | 14 |
| Power and ports | 29–30 | 14–15 |

The following describes the older PDF and is retained as a historical audit, not as V16 layout instructions. Do not import Felucca behavior into this guide. Stock ALGORITHM chooses an FM algorithm; SELECT changes pages; holding HOME toggles BLE MIDI; holding SAVE saves. SEQ must be enabled before REC / PLAY. ARP and SEQ are mutually exclusive. SEQ provides 16 patterns with up to 16 steps, and uses its Voice parameter while PRESETS is inactive.

The older manual does not document flashing, a complete MIDI CC map, bank export, or USB audio; the V16 release now explicitly supplies bank export and USB recording/Loopback. Reset Patches restores the last imported bank, according to the manual; avoid promising the original factory bank. For ambiguous gestures such as Clear or naming confirmation, direct readers to the screen prompt rather than inventing a shortcut.
