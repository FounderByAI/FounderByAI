# Meta

My open-source contributions to projects in the Meta ecosystem.

[Profile](https://github.com/FounderByAI) &nbsp; / &nbsp; [Google](../google/) &nbsp; / &nbsp; [Open pull requests](#open-pull-requests)

## Merged

| Project | Pull request |
| --- | --- |
| **Astryx** | [#15772](https://github.com/meta/astryx/pull/15772) · Remove trailing hash marks from Markdown headings and the outline |

[Cindy Zhang approved the Astryx fix](https://github.com/meta/astryx/pull/15772#pullrequestreview-6585296184). Now a Markdown heading like `## Setup ##` reads **Setup** both on the page and in the outline.

## Reports and reviews

**Astryx** · I reported [a problem with inline backticks](https://github.com/meta/astryx/issues/15773) and [an empty list item that disappeared](https://github.com/meta/astryx/issues/15775). On [#15776](https://github.com/meta/astryx/pull/15776), Cindy Zhang [added a regression test](https://github.com/meta/astryx/pull/15776/commits/01d44c61989cab5b9b23dc81631fd63da90ce4d3) for streamed Markdown.

**Hermes & Prophet** · Both patches deal with numbers that change meaning. In [Hermes](https://github.com/meta/hermes/pull/2467), a two-digit year can turn into a date centuries earlier. In [Prophet](https://github.com/meta/prophet/pull/2859), a holiday called `618` can lose its name when the model reloads.

## Open pull requests

| Project | Pull request |
| --- | --- |
| **Astryx** | [#15774](https://github.com/meta/astryx/pull/15774) · Recognize single-line backtick spans as inline code |
| **Astryx** | [#15776](https://github.com/meta/astryx/pull/15776) · Parse empty list items correctly in streamed Markdown |
| **Hermes** | [#2467](https://github.com/meta/hermes/pull/2467) · Interpret two-digit years in dates as 1950–2049 |
| **Prophet** | [#2859](https://github.com/meta/prophet/pull/2859) · Keep numeric holiday names as text when reloading JSON models |
| **Lexical** | [#10258](https://github.com/meta/lexical/pull/10258) · Detect email links that appear before a URL |

---

[Back to my profile](https://github.com/FounderByAI) · [Google](../google/)
