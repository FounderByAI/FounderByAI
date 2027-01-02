# Google

My open-source contributions to projects in the Google ecosystem.

[Profile](https://github.com/FounderByAI) &nbsp; / &nbsp; [Meta](../meta/) &nbsp; / &nbsp; [Open pull requests](#open-pull-requests)

## Merged

| Project | Pull request |
| --- | --- |
| **Filament** | [#11023](https://github.com/google/filament/pull/11023) · Keep a 3D object from snapping to zero rotation between identical poses |
| **SentencePiece** | [#1453](https://github.com/google/sentencepiece/pull/1453) · Handle missing values and reject unsupported collections in Python trainer options |

[Romain Guy approved the Filament fix](https://github.com/google/filament/pull/11023#pullrequestreview-6581275993). I added a regression test for two keyframes that represent the same rotation but use opposite quaternion signs.

## Reports and reviews

**SentencePiece** · The maintainer confirmed my [TSV reproduction](https://github.com/google/sentencepiece/issues/1448#issuecomment-8301836418) and [explained how the Python API should handle missing values](https://github.com/google/sentencepiece/issues/1449#issuecomment-8301816924). I submitted [#1452](https://github.com/google/sentencepiece/pull/1452) and [#1453](https://github.com/google/sentencepiece/pull/1453).

**[Bazel](https://github.com/bazelbuild/bazel/pull/34233)** · Fabian Meumertzheim approved my fixes for a [string splitting crash](https://github.com/bazelbuild/bazel/pull/34233#pullrequestreview-6583578633) and [JSON formatting](https://github.com/bazelbuild/bazel/pull/34234#pullrequestreview-6583493387). He requested backports for three releases.

<details>
<summary>Bazel backport requests</summary>

| Fix | 8.9.1 | 9.5.0 | 10.0.0 |
| --- | --- | --- | --- |
| [string.rsplit](https://github.com/bazelbuild/bazel/pull/34233) | [#34239](https://github.com/bazelbuild/bazel/issues/34239) | [#34238](https://github.com/bazelbuild/bazel/issues/34238) | [#34240](https://github.com/bazelbuild/bazel/issues/34240) |
| [json.indent](https://github.com/bazelbuild/bazel/pull/34234) | [#34237](https://github.com/bazelbuild/bazel/issues/34237) | [#34236](https://github.com/bazelbuild/bazel/issues/34236) | [#34235](https://github.com/bazelbuild/bazel/issues/34235) |

</details>

**[Angular](https://github.com/angular/angular/pull/72832)** · [Approved by JeanMeche](https://github.com/angular/angular/pull/72832#pullrequestreview-6586560812). My patch stops a trailing `&` in a URL from creating an empty HTTP parameter.

**Google DeepMind** · I [reported a sharp change in contact depth in MuJoCo](https://github.com/google-deepmind/mujoco/issues/4305#issuecomment-8292127179).

## Open pull requests

| Project | Pull request |
| --- | --- |
| **SentencePiece** | [#1452](https://github.com/google/sentencepiece/pull/1452) · Train with normalization rules loaded from a TSV file |
| **Bazel** | [#34233](https://github.com/bazelbuild/bazel/pull/34233) · Avoid a crash when string separators overlap |
| **Bazel** | [#34234](https://github.com/bazelbuild/bazel/pull/34234) · Handle numbers and incomplete literals in the JSON formatter |
| **Bazel** | [#34241](https://github.com/bazelbuild/bazel/pull/34241) · Use the attribute default when comparing matching select branches |
| **Angular** | [#72832](https://github.com/angular/angular/pull/72832) · Ignore empty query segments in HTTP parameters |
| **Angular CLI** | [#35008](https://github.com/angular/angular-cli/pull/35008) · Pick up edited stylesheets after a rebuild |
| **Angular CLI** | [#35013](https://github.com/angular/angular-cli/pull/35013) · Avoid encoding script URLs twice |
| **FlutterFire** | [#19112](https://github.com/firebase/flutterfire/pull/19112) · Preserve encoded path characters in Storage URLs |
| **FlutterFire** | [#19113](https://github.com/firebase/flutterfire/pull/19113) · Decode paths in Realtime Database URLs |
| **Stitch Skills** | [#160](https://github.com/google-labs-code/stitch-skills/pull/160) · Read Lab and LCH colors from live pages |
| **Closure Compiler** | [#4442](https://github.com/google/closure-compiler/pull/4442) · Preserve regular expressions in string concatenation |
| **Closure Compiler** | [#4443](https://github.com/google/closure-compiler/pull/4443) · Return infinity from Math.hypot for infinite inputs |
| **Model Viewer** | [#5286](https://github.com/google/model-viewer/pull/5286) · Align hotspots with the selected point on a 3D model |
| **mono_repo.dart** | [#545](https://github.com/google/mono_repo.dart/pull/545) · Skip hidden folders when finding packages |
| **Lighthouse** | [#17841](https://github.com/GoogleChrome/lighthouse/pull/17841) · Keep errors visible until dismissed |
| **Lighthouse** | [#17842](https://github.com/GoogleChrome/lighthouse/pull/17842) · Hide the browser tooltip when the value is missing |
| **Lighthouse** | [#17843](https://github.com/GoogleChrome/lighthouse/pull/17843) · Collapse the sidebar on narrow screens |
| **Puppeteer** | [#16111](https://github.com/puppeteer/puppeteer/pull/16111) · Reject truncated browser version responses |
| **Puppeteer** | [#16113](https://github.com/puppeteer/puppeteer/pull/16113) · Report failed browser launches in pipe mode |

<details>
<summary>Closed without merging</summary>

| Project | Pull request |
| --- | --- |
| **Angular** | [#72806](https://github.com/angular/angular/pull/72806) · Propagate form state changes to parent forms |
| **Angular** | [#72831](https://github.com/angular/angular/pull/72831) · Keep notifying URL listeners when one removes itself |

</details>

---

[Back to my profile](https://github.com/FounderByAI) · [Meta](../meta/)
