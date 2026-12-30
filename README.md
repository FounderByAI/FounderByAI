![Two robotic arms assembling the lime-green FounderByAI mark](assets/workshop.png)

**I came to software through media buying.** I wanted to know which placements were worth paying for, where conversions came from and what changed after a bid adjustment. Those questions still shape the tools I build with AI agents.

[Tools for media buyers](#tools-for-media-buyers) · [ReloSale](#relosale) · [Video and publishing](#video-and-publishing) · [Tools and prototypes](#tools-and-prototypes) · [Open source](#open-source)

## Tools for media buyers

| Project | What it does |
| --- | --- |
| **Optimizer** | Compares the cost per conversion across placements, suggests bid adjustments against a target CPA and records each change for later review. |
| **Ad Tracker** | Matches conversion notifications from partners to the original ad clicks so buyers can trace a sale back to its source. |
| **Agency CRM** | Keeps advertiser contacts, conversations and partner referrals together. Managers can review the team's outreach and export activity reports to Excel. |

## ReloSale

[ReloSale](https://www.relosale.com/en) is a marketplace for people moving abroad. Someone arriving in a new country can find a rental, buy furniture and ask local residents for advice. Automatic translations help buyers read listings, and built-in chat lets them contact sellers directly.

I built the marketplace with **Next.js, TypeScript and PostgreSQL**. It was my first hands-on SEO project and reached **nearly 500 daily clicks from Yandex**. The site now covers seven countries.

## Video and publishing

### GenVideo

I built a production workflow for short animated videos, from script and narration to scene assembly and editing. Early on, a character could look different in every shot. I now generate reusable movements with LTX and assemble scenes in Remotion, so I can change the timing of a line without regenerating the entire shot.

### ContentForge

ContentForge turns source material into WordPress articles. It extracts facts, builds an outline and drafts each section. The final checks cover search optimization and originality before publication.

![ContentForge workflow from source material through fact extraction, drafting and editorial checks to WordPress](assets/contentforge.svg)

## Tools and prototypes

| Project | What it's for |
| --- | --- |
| **Horizon** | A macOS planner that connects long-term goals to weekly plans. I can put a specific step on the calendar and review progress over time. |
| **Shtab** | A personal dashboard that turns Markdown notes into a weekly view of projects, goals and recent Git activity. |
| **Webvisor** | A browser QA tool for recording and replaying user journeys across different screen sizes and languages. |
| **MobiLab** | An Android testing prototype that gives each test profile its own emulator, making it easier to reproduce a bug in isolation. |
| **Tunnel** | A Windows app for working with AI agents. Each conversation has its own workspace for files, code and results. |
| **Lure a Dinosaur** | A Roblox game concept. Players use food to lure dinosaurs back to a nursery and gradually fill an island field guide. |

## Open source

### CPython

I proposed a fix for [Python's source encoding detection](https://github.com/python/cpython/pull/165081). With a carriage return as the line break, `tokenize.open()` could miss a valid encoding declaration on line two or accept one on line three. My patch checks the first two physical lines and includes regression tests for both cases.

### jc

I submitted four parser improvements to [`jc`](https://github.com/kellyjonbrazil/jc), a Python library that converts command output into structured data.

| Pull request | Problem addressed |
| --- | --- |
| [#1141 · Linux `df -i`](https://github.com/kellyjonbrazil/jc/pull/1141) | Inode counts and usage percentages came back as strings, making numeric comparisons unreliable. |
| [#1140 · macOS `arp -al`](https://github.com/kellyjonbrazil/jc/pull/1140) | The parser failed on the extended macOS table with expiration times and reference counts. |
| [#1139 · Linux `ps -Z`](https://github.com/kellyjonbrazil/jc/pull/1139) | A space in an AppArmor label shifted the user ID, process ID and remaining columns. |
| [#1135 · ARM interrupts](https://github.com/kellyjonbrazil/jc/pull/1135) | Some ARM interrupt rows have a single system-wide count or no count at all. The parser expected one per CPU. |

[My public pull requests in other projects](https://github.com/search?q=is%3Apr+is%3Apublic+author%3AFounderByAI+-user%3AFounderByAI&type=pullrequests)
