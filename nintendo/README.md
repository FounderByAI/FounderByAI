<p><a href="#user-content-switch-projects"><picture><source media="(max-width: 640px), (min-width: 768px) and (max-width: 950px)" type="image/heic" srcset="../assets/play-phone.webp" width="100%"><source media="(max-width: 640px), (min-width: 768px) and (max-width: 950px)" type="image/avif" srcset="../assets/play-phone.avif" width="100%"><source media="(max-width: 640px), (min-width: 768px) and (max-width: 950px)" srcset="../assets/play-phone.webp" width="100%"><source type="image/heic" srcset="../assets/play.webp"><source type="image/avif" srcset="../assets/play.avif"><img src="../assets/play.webp" width="100%" align="top" alt="Tested on a real Switch. I play community game ports on my own console, find what breaks and write tools for it."></picture></a></p>

[Switch projects](#switch-projects) · [Tools and code](#tools-and-code) · [Back to my profile](https://github.com/FounderByAI)

## Switch projects

### Need for Speed ProStreet

I got the existing text and voice tracks working on my Switch. The maintainer needed a specific title update, so I shared the identifiers and checksums from my copy. He shipped his own build 100 minutes later.

[Discussion #7](https://github.com/Wivi2013/prostreet-nx/issues/7) · [My test report and screenshots](https://github.com/Wivi2013/prostreet-nx/issues/7#issuecomment-8262593470) · [Maintainer’s reply](https://github.com/Wivi2013/prostreet-nx/issues/7#issuecomment-8265452789) · [Release v1.4.0](https://github.com/Wivi2013/prostreet-nx/releases/tag/Release6)

### Quake 4 · openQ4

My Switch returned to the home screen before the game reached its menu. I traced the problem to a missing manifest. Restoring it got me to the main menu.

- [PR #1 · Document the required manifest](https://github.com/VLPLAY-Games/openQ4_S/pull/1)
- [PR #2 · Prepare a localization pack from PC files](https://github.com/VLPLAY-Games/openQ4_S/pull/2)
- [PR #3 · Check an installation before copying it to the SD card](https://github.com/VLPLAY-Games/openQ4_S/pull/3)

### Battlestations: Midway

I revised the font checks after maintainer feedback, added two regression tests and verified that all 3,494 strings kept their placeholders.

[Discussion #3 · Test results and Switch screenshots](https://github.com/Wivi2013/midway-nx/issues/3) · [Font check and regression tests](https://github.com/FounderByAI/midway-nx/commit/bee7ad2aa8dba3b0f7ee5a059b09f9bad6b6eada)

### Beyond Good & Evil — 20th Anniversary Edition

The menus were translated, but the characters still spoke English. I tested the voice pack on my Switch and wrote up the setup steps for the community catalog.

[PR #8 · Voice pack setup guide](https://github.com/Langegen/switch-game-collection/pull/8)

## Tools and code

| Project | My work |
| --- | --- |
| ProStreet NX | [Installer recovery](https://github.com/FounderByAI/prostreet-nx/commit/d91a642e38dd636fd0c9b7f76e37407d624d1a11) · [Text localization tool](https://github.com/FounderByAI/prostreet-nx/blob/446ecd180f8a8317f1618d9104aa9e4e2915d038/tools/russian_text.py) |
| openQ4 | [Installation checker](https://github.com/FounderByAI/openQ4_S/blob/bf0b311c5b84a2c853d3853139759d6d7bcf41de/tools/switch/check_install.py) · [Language pack builder](https://github.com/FounderByAI/openQ4_S/blob/dc0f4a7cede39d3d72008ad5cf7f94e9ae3c39fb/tools/switch/prepare_russian.py) |
| Midway NX | [Text importer](https://github.com/FounderByAI/midway-nx/blob/bee7ad2aa8dba3b0f7ee5a059b09f9bad6b6eada/tools/russian_text.py) |

[Back to my profile](https://github.com/FounderByAI)
