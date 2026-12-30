![Two robotic arms assembling the lime-green FounderByAI mark](assets/workshop.png)

**I'm an entrepreneur and AI builder.** I run an advertising agency and founded ReloSale, a marketplace for people moving abroad. I use AI agents for product research, prototyping and code review.

[ReloSale](#relosale) · [SEO Opportunity Finder](#seo-opportunity-finder) · [OpenRTB Inspector](#openrtb-inspector) · [AdTech](#adtech) · [Tools and prototypes](#tools-and-prototypes) · [Open source](#open-source)

## ReloSale

Finding an apartment in a new country is only half the job. You also need to understand the listing, check who posted it and ask someone local what the neighborhood is like. I built **[ReloSale](https://www.relosale.com/en)** to bring those steps together.

[![ReloSale — an illustrated waterfront connecting the seven countries on the marketplace](assets/relosale.png)](https://www.relosale.com/en)

ReloSale connects buyers, sellers and local businesses across **seven countries** — Turkey, Georgia, the UAE, Serbia, Thailand, Vietnam and Kazakhstan.

- **Find a home.** Someone moving to Tbilisi can browse furnished apartments on a map, compare prices in a familiar currency and get alerts when new listings match a saved search.
- **Check the seller.** Buyers can read translated listings, filter for sellers who speak their language and check reviews and verification badges before starting a chat.
- **Get settled.** Once they have the keys, they can find furniture, hire a mover or look for work. On ReloHub, residents share guides, answer questions and review local businesses.

I built ReloSale with **Next.js, TypeScript and PostgreSQL**. It was my first hands-on SEO project. One milestone was reaching **nearly 500 clicks a day from Yandex**.

[Explore the marketplace](https://www.relosale.com/en) · [Browse the community](https://www.relosale.com/en/hub) · [See how it works](https://www.relosale.com/en/how-to-use)

## Open-source tools

### SEO Opportunity Finder

Find pages with low click-through rates, rankings close to the top three and traffic declines in Google Search Console or Yandex Webmaster exports. Compare two periods, check which URLs compete for the same query and download a prioritized CSV. Files stay in your browser.

[Try the demo](https://founderbyai.github.io/seo-opportunity-finder/) · [Source code on GitHub](https://github.com/FounderByAI/seo-opportunity-finder) · MIT

### OpenRTB Inspector

Paste a bid request and response to spot mismatched impression IDs, bids below the price floor and late responses. You can also compare two JSON documents field by field. All checks run locally in your browser.

[Try the demo](https://founderbyai.github.io/openrtb-inspector/) · [Source code on GitHub](https://github.com/FounderByAI/openrtb-inspector) · MIT

## AdTech

### Optimizer

Optimizer helps advertisers decide where to buy traffic and how much to bid. It supports live campaigns in a business with **over $1 million in turnover**.

A campaign can hit its target cost per acquisition (CPA) while individual placements lose money. Optimizer breaks down the cost per conversion by placement, recommends where to raise or lower bids and logs each change so buyers can check the result.

### Ad Tracker

A **private advertising tracker** for attributing sales and sign-ups to the ads that generated them. It matches each partner's conversion report to the original click, so a media buyer can trace a result back to its campaign and traffic source.

### Agency CRM

My agency connects advertisers with ad networks through their **referral programs**. When a referred advertiser buys traffic, the network pays the agency a commission based on that spend.

I built the CRM for my team to track each introduction, from the first conversation to the referral. Managers can see who owns the relationship, review past conversations and export activity reports to Excel.

## Tools and prototypes

| Project | What it's for |
| --- | --- |
| **GenVideo** | An AI video generator that turns scripts into short videos, creates voiceovers and edits scenes to match the narration. |
| **[ContentForge](assets/contentforge.svg)** | A publishing tool that extracts facts from source material, drafts articles and checks SEO and originality before publishing to WordPress. |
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
