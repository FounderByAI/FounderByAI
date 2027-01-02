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
