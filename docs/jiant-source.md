# JIANT V10.8.78 source baseline

Checked 2026-12-02 against public release V10.8.78. The upstream README and `web/PUBLIC_RELEASE.json` identify the public build source as `4c47c8247a5f2cfdbe05e9b6643312288d59fbdd`; repository documentation was checked at `1ec5adede77ab151e34302240f7380b1832021c6` (2026-12-01). This is newer than the earlier V10.8.76/10.8.72 search snapshots. V10.8.76 remains available as Classic. Do not substitute the development or beta installer for the public version.

Primary sources:

- [Pinned public-build source](https://github.com/juanjiant-bit/JIANT/tree/4c47c8247a5f2cfdbe05e9b6643312288d59fbdd/firmware/src)
- [Pinned README](https://github.com/juanjiant-bit/JIANT/blob/4c47c8247a5f2cfdbe05e9b6643312288d59fbdd/README.md)
- [Pinned full manual](https://github.com/juanjiant-bit/JIANT/blob/4c47c8247a5f2cfdbe05e9b6643312288d59fbdd/docs/MANUAL.md)
- [Pinned first steps](https://github.com/juanjiant-bit/JIANT/blob/4c47c8247a5f2cfdbe05e9b6643312288d59fbdd/docs/FIRST-STEPS.md)
- [Pinned changelog](https://github.com/juanjiant-bit/JIANT/blob/4c47c8247a5f2cfdbe05e9b6643312288d59fbdd/CHANGELOG.md)

## Current-release facts incorporated

- V10.8.78 adds MATH BYTE ALGO B / MORPH, step RAMP as a MOD-matrix source, and preserves RAMP on an empty DRUM step when a lock is added. It includes V10.8.77's MATH TIME, LOCK by default so notes transpose pitch without changing formula time.
- V10.8.76 shows the 1–16 of 64 step-window hint after power-on; PRESETS moves the cursor to later steps.
- V10.8.75 adds MATH ALGO USER: per-track formula up to 64 bytes, INT for BYTE and FIX for FLOAT, up to four USER voices, saved with the project.
- V10.8.74 adds the reverb GATE page. V10.8.73 adds OTT DEPTH 85–100 extreme compression. V10.8.72 adds six DIST formula types and changes the OTT curve.
- V10.8.51 and later mark pre-V10.7 projects for JIANT Studio conversion. V10.8.78 supports six songs; earlier builds supported eight. Back up before update and retain old project exports.
- Late-2026 FM-1 devices use a different flash chip; V10.8.78 fixes saving there. This guide does not claim physical testing on every hardware revision.

## Coverage matrix

| Guide chapter | Primary evidence |
| --- | --- |
| Quick start, controls, pages | `docs/MANUAL.md` sections 0–3; `docs/FIRST-STEPS.md`; `firmware/src/ui_input.c`, `ui_layer.c`, `ui_lens.c` |
| Engines, DRUM-X | Manual sections 4–5; `engines.c`, `eng_*.c`, `params.c`, `ui_dx.c`, `ui_fm6op.c` |
| Sequencer, recording | Manual section 6 and V10.8 changelog; `seq.c`, `seq_live.c`, `ui_tools.c`, `ui_euclid.c`, `ui_events.c`, `motion.c` |
| Songs and generator | Manual sections 7–8; `song_main.c`, `song_play.c`, `song_save.c`, `song_dice.c`, `gen.c`, `gen_loop.c` |
| Effects and modulation | Manual sections 9–10; `fx.c`, `master.c`, `mod.c`, `perform.c`, `params.c` |
| Performance | Manual section 11; `ui_layer.c`, `perform.c`, `pfx.c`, `seq_live.c` |
| Save and recovery | Manual section 12, README installation notes; `storage.c`, `project.c`, `editor_backup.c`, `song_save.c` |
| MIDI/USB | Manual section 14 and `docs/MIDI.md`; `midi_control.c`, `midi_clock.c`, `midi_uart.c`, `usb.c`, `usb_host.c`, `bt.c` |
| Install, return to stock | README installation flow and web installer; `ota.c`, `ota_hw.c`, `storage_hw.c`. No manual flash-address instructions are inferred. |

The app includes independently written Chinese and English summaries, not a full copy of the upstream manual. For complete per-parameter tables and the current device prompts, use the pinned upstream manual. Exact interaction is context dependent: the FM-1 screen and firmware version take precedence over a generalized shortcut list. No physical device was flashed or tested for this document.
