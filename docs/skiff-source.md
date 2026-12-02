# SKIFF FM-1 guide source record

Checked: **2026-12-02** (Asia/Shanghai). Guide baseline: **SKIFF v2.7.2**, released **2026-11-25**.

The intended upstream is [illuminus5/skiff](https://github.com/illuminus5/skiff), a six-track M-VAVE FM-1 / SMK-37 Pro firmware derived from Felucca. The unrelated `chancehouston/skiff-fm1` research repository is not a source. SKIFF and SLOOP are separate firmware branches; neither the SLOOP layer map nor its recording-ready / rescue gestures apply by analogy.

All firmware facts are pinned to release commit:

```text
392c1dfab4d8d2700e0d24f1ef61cc071d2529ab
```

[Release v2.7.2](https://github.com/illuminus5/skiff/releases/tag/v2.7.2) and [fixed README](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/README.md) identify 2.7.2. The actual FM-1 asset is [`skiff-2.7.2.fwsc`](https://github.com/illuminus5/skiff/releases/download/v2.7.2/skiff-2.7.2.fwsc). `FM-1_727` is its internal package / hardware identity, not the download filename. SMK-37 builds have `-smk37` in their asset names; `skiff-2.7.2.zip` is also a release asset. Do not select the keyboard build for FM-1.

## Deliverable and evidence boundaries

`src/content-skiff.js` exports `window.FM1SkiffLocales` with `zh` and `en` locales. Each has 34 chapters, 110 sections, a source dictionary, `version: '2.7.2'` and `checkedAt: '2026-12-02'`. The two languages share chapter and section IDs. Internal links use `#/skiff/…` and shared chapters include `quick-start`, `controls`, `presets`, `saving`, `shortcuts` and `sources`.

The prose and teaching sequence are independently authored. Behavioural evidence comes from the fixed release source, with README used for feature descriptions, installation / migration constraints and hardware context. Source code wins over older comments or prose when a current executable branch is unambiguous. No physical FM-1 was operated, flashed, calibrated or recovered during this research; USB, audio, timing and hardware reliability claims are source checks rather than hands-on verification. No newer `main` behaviour is claimed.

The upstream firmware is GPL-3.0-only; retained parameter names and factual control mappings identify the actual device interface. No firmware binary is redistributed by this manual.

## Primary source index

Every path below is relative to the fixed commit, not an unpinned default branch:

| Source | Evidence used |
| --- | --- |
| [README.md](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/README.md) | Release feature tour, memory and voice limits, 14 engines, installation, recovery, format migration, complete menu semantics, MIDI map, scale / chord follow, USB audio and sync |
| [ui_input.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/ui_input.c) | Actual button / encoder dispatch, REC states, selections, copy / paste, step entry, parameter locks, song actions, action-page controls |
| [ui_layer.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/ui_layer.c) | Layer table, hold / lock / exit semantics, GLO key order, EDIT engine / lane actions, REC settings, PERFORM, layer restoration |
| [ui.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/ui.c) | Page visibility, HOME parameters, remembered family pages, visible-track window, drum grid, playhead follow, voice / UI context |
| [params.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/params.c) | Four-knob page table, labels, enumeration options, parameter ranges, modulation routes, FX insertion types |
| [engines.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/engines.c) | Visible engine order, retired DIGITAL index, shared memory and heavy-engine exclusion for T5 / T6 |
| [ui_fm6.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/ui_fm6.c) | All five OPERATOR and five ALL OPS windows, ratios / fixed-frequency ranges, operator / window encoders |
| [ui_dx.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/ui_dx.c) | Four DRUM-X SOUND windows and their A / B patches, wave / filter / pitch-shape options |
| [ui_slice.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/ui_slice.c) | Marker / END selection, POS, SPLIT / JOIN, 32-slice limit, user-only editing, MAN adoption, persistence |
| [ui_name.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/ui_name.c) | Twelve-character names, grouped white-key input, 0.8 s cycle, black-key operations, cursor / character knobs, save / cancel |
| [ui_tools.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/ui_tools.c) | Every SEQ TOOLS white key, lane-only operations, Euclidean preview, DOUBLE / HALF, undo / restoration |
| [ui_take.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/ui_take.c) | Running TAKE versus stopped FREE TAKE, 30 s capture, 2.5 s phrase gap, four free-take knobs, accept / cancel / undo tempo distinction |
| [ui_events.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/ui_events.c) | AUTOMATION rows, PLAY / CLEAR top row, ADD LOCK, move, parameter, value, DELETE, LOCK / AUTO toggle and 64-record limit |
| [motion.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/motion.c) | Lock / automation capture, eligible track parameters, shared recording semantics |
| [seq.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/seq.c) | Timing, note continuation, quantization, per-step conditions, ratchets, FLAM and NUDGE |
| [ui_menu.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/ui_menu.c) | Menu rows, setting labels, action dispatch and settings formatting |
| [midi_control.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/midi_control.c) | Channel / controller handling and external control |
| [midi_clock.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/midi_clock.c) | Clock / transport / position handling |
| [SMK37.md](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/SMK37.md) | Linked hardware-specific installation / recovery reference; SMK prerequisites also stated in fixed README |

### Engine parameter definitions

Each engine section presents EDIT page 1 and page 2 in physical KNOB 1–4 order. HOME selects a different four by each engine's `.knob` mapping. Numeric 0–127 storage is not relabelled as 127%; display formatting determines percentages / time / Hz. Dynamic descriptors are retained rather than forcing one permanent label.

| Engine | Fixed source | Additional interpretation |
| --- | --- | --- |
| ANALOG | [eng_analog.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/eng_analog.c) | SYNC renames DETUNE; SUB renames MIX |
| FM6 | [eng_fm6.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/eng_fm6.c) | Eight macros separate from full patch editor |
| PHASE | [eng_phase.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/eng_phase.c) | DCW / ENV, two waves and FOLD |
| LOFI | [eng_lofi.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/eng_lofi.c) | WRAM uses WAV#, STEP uses DCY |
| SAMPLE | [eng_sample.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/eng_sample.c) | Unused slots shown as dashes; 3 × 80 KiB FM-1 slots with at most 16 zones; SMK has one slot |
| VOICE | [eng_formant.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/eng_formant.c) | `voice.c` is voice management, not the VOICE engine; actual parameters come from ENG_FORMANT |
| TRIO | [eng_trio.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/eng_trio.c) | Pitch2 / 3 and multimode controls |
| WHEEL | [eng_wheel.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/eng_wheel.c) | Drawbar registration and band trims |
| GRAIN | [eng_grain.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/eng_grain.c) | T1–T4 only |
| PHYS | [eng_phys.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/eng_phys.c) | MEMB: STRUCT→HARM, BOW→BEND. SYMP: STRUCT→CHRD, POS→SYMP, BOW→BUZZ. T1–T4 only |
| NOISE | [eng_noise.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/eng_noise.c) | LFSR / META: DENSITY→LEN and CRUSH→CLK |
| SLICE | [eng_slice.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/eng_slice.c) | Built-in and user sources, playback macros; ui_slice.c handles marker editing |
| DRUM | [eng_drum.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/eng_drum.c) | Nine synthesis kits plus user slots; lane tuning / decay / pan separated |
| DRUM-X | [eng_drumx.c](https://github.com/illuminus5/skiff/blob/392c1dfab4d8d2700e0d24f1ef61cc071d2529ab/firmware/src/eng_drumx.c) | Track macros around one project-shared kit; ui_dx.c edits its A / B patches |

## Chapter coverage matrix

| Chapter ID | Coverage | Main evidence |
| --- | --- | --- |
| quick-start | Prerequisites, backup before NEW, fixed tempo, count-in, REC without extra PLAY, bass overdub, named project save | README; ui_input `rec_tap`; ui_layer REC; action pages |
| controls | Every physical control, taps, holds, SHIFT, menu release, locking / unlocking, tempo lock, keys in layers | ui_input; ui_layer; params |
| presets | 148 sounds, 32 USER, LIST, type filter, FAV, engine selection / INIT, track limits, DRUM-X kit consequences | README; ui_input browser; ui_layer EDIT; engines |
| engines | All 14 EDIT parameter tables, model-dependent names, total / per-engine voices | eng_*.c; engines; README |
| fm6 | Six operators, ten full-patch parameter windows, algorithm / ratio / fixed frequency / scaling / LFO | ui_fm6; eng_fm6 |
| envelopes | ENV / ENV2 ADSR, ENV SYNC, voice allocation, mono / legato / unison, glide / spread | params page table and enumerations |
| modulation | LFO / LFO2, all 11 MOD routes, fixed seven plus four slots, sources / destinations | params; README |
| scales | All quantization modes and 16 scales, root / transpose, chords / voicings, strum, SOLO exceptions | params; README scale keyboard |
| chord-follow | FOLLOW setup, KEY / SCALE / FIT, source-note choices, mute / stop / record boundaries | README chord follow; params |
| arpeggiator | 14 active modes, timing, chance / swing / order, chord input and KBD HOLD | params; README |
| tracks | Six independent tracks, selected MIXER, visible-four GLO levels, black mutes, white solos, ALL / FILL / TAP, restart | ui_layer; ui.c `trk_top`; ui_input mixer |
| drums | Eight GM lanes, drum grid, ACC and page keys, lane controls / mutes, full DRUM-X SOUND sheet | ui.c grid; ui_input grid / locks; ui_layer EDIT; ui_dx |
| live-recording | Five REC states, multi-arm, count-in, overdub, click / feel, clear, recording-pass undo | ui_input `rec_tap` / `seq_entry`; ui_layer REC |
| takes | Running retrospective TAKE, stopped FREE TAKE picker, phrase limit, SET / KEEP, accept / cancel / undo scope | ui_take; README |
| step-recording | Stopped armed roll entry, chord capacity, held-entry length, edit ranges, overlapping notes, copy / paste | ui_input `seq_entry`, selection / clipboard; README |
| pattern-settings | LENGTH / DIV / SWING / GATE / DIR, all conditions, ratchet / FLAM, NUDGE and TYPE | params; ui_input FEEL; seq |
| automation | Last-sound-page locks, held-step EDIT lock-only clear, AUTO recording, all list actions, shared capacity | ui_input locks; ui_events; motion |
| sequence-tools | Every whole-pattern / lane tool key, Euclid knobs / confirm, transforms, restoration | ui_tools; ui_layer |
| patterns | Pool 01–64 shared by four projects, references, independent copies, persistence, CLEAR / EMPTY / UNUSED | README patterns; ui_input bank actions |
| songs | A–P, all list actions, CHAIN, repeats, REST, SONG OFF / ON / ONCE, entry sound, shift-play / delete | README patterns / song; ui_input song |
| performance | ARP-held PERFORM, launches / timing, staged mute / cut, 16 scenes, four throws, MOMENTARY | ui_layer; README |
| effects | Track sends versus shared buses, DRIVE / INSERT all types and cards, delay modes, chorus / reverb, SLICER / DUCK | params; README |
| fx-performance | All 14 white-key effects, mute black keys, priority stacking, four macros, latch and clear | README FX map; ui_layer |
| samples | Slot capacity / zones, WAV workflow, per-sample sends, user drum kits, empty-slot behaviour, manual slice operations | eng_sample; README engines; ui_slice |
| saving | USER / PROJECT actions, rename modes, NAME key map, 4 project slots, autosave intervals, full backup | ui_input actions; ui_name; README RESTORE LAST |
| undo | Six global levels, redo, pattern-specific context, layer-local restoration distinctions | ui_take undo; ui_input; ui_layer |
| midi | Channel routing, EXT / OFF, all note / controller settings, complete CC map, learn / reserved CCs, remote buttons / relative knobs | README MIDI / menu; midi_control |
| usb-sync | Stereo 44.1 kHz capture, MASTER / FIXED, EQ effect, INT / USB / TRS clock, Song Position, analog sync / PPQN / polarity | README USB / menu; midi_clock |
| editor | Web MIDI connection, editing domains, piano roll, remote Screen / fullscreen and service version boundary | README editor tour and release features |
| settings | Five complete menu tabs, every release setting, CPU / clock fallback, display and write constraints | ui_menu; README every setting |
| installation | Actual asset / internal identity, backup, Python versus browser, old-format conversion, V15 / V16 return, SMK prerequisites | Release assets; README install / compatibility; linked SMK37 |
| troubleshooting | Sound / keyboard / recording / pool / MIDI diagnosis, display and CPU fixes, interrupted update and chip boot states | README release / recovery; input / menu |
| shortcuts | Prerequisite-based panel, layer, performance, step / song and encoder combination index | ui_input; ui_layer; referenced dedicated chapters |
| sources | Correct repository / version / SHA / check date, source boundaries and primary links | Release and all sources above |

## Resolved conflicts and high-risk distinctions

1. **HOME is SHIFT while held.** The current `ui_input` dispatch arms `home_long`, defers MENU to release, and suppresses it after a SHIFT combination. It does not open the menu immediately on reaching the hold threshold. A menu can be closed with HOME.
2. **HOLD is configurable.** Layer source describes 0.3–0.6 s settings. Do not reuse old comments saying a fixed 0.7 s for HOME / SAVE / REC.
3. **SAVE hold is undo.** It provides six shared history levels. OCT− / OCT+ browse undo / redo while its box is visible. SAVE is not a scene / project shortcut layer; only PERFORM SCENE uses held SAVE plus a key for scene storage.
4. **REC outside stopped synth NOTES starts transport.** `rec_tap` arms then sets `transport_req = 1` when stopped, except the stopped roll branch. An extra PLAY in the quick-start sequence would stop recording / count-in. REC on an already armed selected track disarms all tracks. A different unarmed track can be added.
5. **Stopped armed synth NOTES is step recording.** During live playback, armed keys record at the playhead; with REC off keys pick existing notes. Drum-grid white keys remain steps and black keys select lanes.
6. **SEQ held is TOOLS; ARP held is PERFORM.** These are not SLOOP's step-key layer / note-repeat mapping. Short taps still open the normal parameter families.
7. **GLO white-key order follows the actual current table.** F3–D4 are six held solos, E4 unmute all, F4 held FILL, G4 tap. The shared black mute map is F#3 / G#3 / A#3 / C#4 / D#4 / F#4. Some old comments mention earlier FILL positions; the current `GLO_W` dispatch wins.
8. **GLO knobs follow the visible window.** `trk_top()` yields tracks 1–4, 2–5 or 3–6 depending on selection; they are not always T1–T4.
9. **Parameter locks use the last eligible sound page.** Held step + KNOB 1–4 on NOTES uses remembered sound-page parameters, not the roll's four edit operations. Held-step EDIT clears locks only; EDIT alone on armed NOTES clears the step and its locks.
10. **FM6 / DRUM-X patch editing is separate from eight engine macros.** PRESETS picks operator / drum lane on sheets and SELECT scrolls windows. Operator names are literal patch fields, not the stock firmware's physical operator keys.
11. **Dynamic PHYS card positions are checked.** CHRD replaces STRUCT, SYMP replaces POS and BUZZ replaces BOW for SYMP; MEMB changes STRUCT→HARM and BOW→BEND.
12. **Patterns are shared data without sound.** Copying a reference is not copying the pattern. EMPTY changes referenced patterns; UNUSED can delete material a user still wants even though no entry points at it. CLEAR TRACKS / CLEAR SONG preserve pooled material differently.
13. **TAKE and FREE TAKE differ.** Running TAKE adds a prior pass; stopped FREE TAKE replaces the pattern. Cancelling the free-take picker restores its tempo, whereas accepted-take normal undo retains tempo.
14. **USER / PROJECT rename has current action cards.** README / old ui_name comments mention EDIT to rename, but the current action dispatch has USER KNOB 3 ERASE→NAME and PROJECT KNOB 2 DELETE→NAME. The guide follows that dispatch rather than documenting a stale EDIT shortcut.
15. **MIDI / USB scope is explicit.** Port name remains Felucca, FM-1 TRS is input, stereo USB audio is a computer recording input, and no per-track USB audio / Bluetooth support is inferred. ALL note output defaults from 2.2; EXT sends even with NOTES OUT OFF.
16. **Recovery depends on observed state.** UPDATE MODE / Felucca Update is the resumable SKIFF loader, WL82 UBOOT1.00 is chip boot mode, and a totally missing USB device is a separate diagnosis. No SLOOP OCT− power-on rescue is suggested. OCT− + OCT+ held five seconds is only the upstream legacy-flash recovery transition, not a routine shortcut.
17. **SMK-37 is a compatibility boundary.** Its own build, V016 prerequisite and individual calibration backup, USR1-only storage and TRS MIDI OUT cannot be silently transferred to FM-1 instructions.

## Validation

- `node --check src/content-skiff.js` passes.
- Evaluating the content file in a Node VM confirms 34 chapters and 110 sections in both locales, identical chapter / section IDs, no missing chapter source IDs and no broken `#/skiff/…` internal links.
- The parent integration task runs repository-level route, search, build and Sites checks after loading this content in the firmware registry.
- Device installation, USB enumeration / audio capture, MIDI hardware routing and calibration / recovery were not exercised on hardware.

## Live tools

These URLs intentionally remain live, because they are services rather than fixed-source evidence:

- [SKIFF installer](https://illuminus5.github.io/skiff/webapp/installer/)
- [SKIFF Editor](https://illuminus5.github.io/skiff/webapp/editor/)
- [Learn SKIFF](https://illuminus5.github.io/skiff/learn/)
- [Firmware browser emulator](https://illuminus5.github.io/skiff/try/)
