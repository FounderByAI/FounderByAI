[Cindy Zhang approved the Astryx fix](https://github.com/meta/astryx/pull/15772#pullrequestreview-6585296184). Now a Markdown heading like `## Setup ##` reads **Setup** both on the page and in the outline.

## Reports and reviews

**Astryx** · I reported [a problem with inline backticks](https://github.com/meta/astryx/issues/15773) and [an empty list item that disappeared](https://github.com/meta/astryx/issues/15775). On [#15776](https://github.com/meta/astryx/pull/15776), Cindy Zhang [added a regression test](https://github.com/meta/astryx/pull/15776/commits/01d44c61989cab5b9b23dc81631fd63da90ce4d3) for streamed Markdown.

**Hermes & Prophet** · Both patches deal with numbers that change meaning. In [Hermes](https://github.com/meta/hermes/pull/2467), a two-digit year can turn into a date centuries earlier. In [Prophet](https://github.com/meta/prophet/pull/2859), a holiday called `618` can lose its name when the model reloads.
