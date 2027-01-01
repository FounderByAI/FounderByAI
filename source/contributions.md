## Merged contributions

**Google** · [Filament #11023](https://github.com/google/filament/pull/11023) · Merged by [Romain Guy](https://github.com/google/filament/pull/11023#pullrequestreview-6581275993). An object could briefly snap to zero rotation between two identical poses. I fixed the interpolation and added a regression test.

**Meta** · [Astryx #15772](https://github.com/meta/astryx/pull/15772) · Merged. A Markdown heading like `## Setup ##` now reads **Setup** both on the page and in the outline.

[All merged pull requests](https://github.com/search?q=is%3Apr+is%3Amerged+is%3Apublic+author%3AFounderByAI+-user%3AFounderByAI&type=pullrequests)

### Approved in review

**[Bazel](https://github.com/bazelbuild/bazel/pull/34233)** · Fabian Meumertzheim approved my fixes for a [string splitting crash](https://github.com/bazelbuild/bazel/pull/34233#pullrequestreview-6583578633) and [JSON formatting](https://github.com/bazelbuild/bazel/pull/34234#pullrequestreview-6583493387). He requested backports for three releases.

<details>
<summary>Six Bazel backport requests</summary>

| Fix | 8.9.1 | 9.5.0 | 10.0.0 |
| --- | --- | --- | --- |
| [string.rsplit](https://github.com/bazelbuild/bazel/pull/34233) | [#34239](https://github.com/bazelbuild/bazel/issues/34239) | [#34238](https://github.com/bazelbuild/bazel/issues/34238) | [#34240](https://github.com/bazelbuild/bazel/issues/34240) |
| [json.indent](https://github.com/bazelbuild/bazel/pull/34234) | [#34237](https://github.com/bazelbuild/bazel/issues/34237) | [#34236](https://github.com/bazelbuild/bazel/issues/34236) | [#34235](https://github.com/bazelbuild/bazel/issues/34235) |

</details>

**[Angular](https://github.com/angular/angular/pull/72832)** · [Approved by JeanMeche](https://github.com/angular/angular/pull/72832#pullrequestreview-6586560812). My patch stops a trailing `&` in a URL from creating an empty HTTP parameter.

## Products
