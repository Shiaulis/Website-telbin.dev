---
title: "What I've learned while shipping my app with AI"
description: "Reviving my iOS weather app Eesti Ilm in a week with AI agents—what AI handled well, and why scope, taste, quality control, and human touch still matter."
pubDate: 2026-12-02
image: "/images/what-ive-learned-while-shipping-my-app/eesti-ilm-social.png"
---

![Eesti Ilm app cover](/images/what-ive-learned-while-shipping-my-app/eesti-ilm-cover.jpg)

I haven't had many side projects over the years, and only one has really survived: Eesti Ilm, a tiny weather app that fetches forecasts from Estonia's government weather agency. I never promoted it and always treated it as my learning platform. And I'm still learning from it these days.

I first built the app back during the COVID times. At the time, having a published app on the App Store was a common way for mobile developers to prove their skills. I picked a simple weather app just to learn the full release cycle, shipped it in a couple of months, and tried a few ideas like iPad support and widgets. After that, I lost my momentum. Real improvements took more time than I had, so I only kept it working with new iOS versions now and then. In 2025, I tried using ChatGPT and early agents to refresh the design and icon, but the output was far from what I wanted, so version 3.0 never made it to the store.

Fast forward to the end of 2026. A month ago, I was laid off from Pipedrive. It took time to adjust to that reality, and I still don't know exactly what my next chapter looks like. While figuring it out, I wanted to keep two of my strongest skills sharp: building apps and working with AI agents. So I dedicated the last week of November to reviving the app. Not just polishing the code, but treating it like a real product again.

![Eesti Ilm app before and after](/images/what-ive-learned-while-shipping-my-app/eesti-ilm-app-before-after.jpg)

Most people believe building an app is mostly coding. In reality, it is more about everything you need to do around it. And that's where side projects usually die. In my usual passionate way, I spent four days rebuilding the foundation and infrastructure from scratch. Those are things that would have taken me a couple of weeks in the past:
- A clean landing page, support flow, and privacy policy
- A translation setup so my lovely partner [Elisa](https://www.facebook.com/jaksonelisa) could help with the Estonian text for both the app and the website without ever touching code
- A small design book defining the app's colors, typography, and visual rules so the app and website match
- An automated setup for App Store screenshots and releases, instead of doing everything manually

![Loojang design book for Eesti Ilm](/images/what-ive-learned-while-shipping-my-app/eesti-ilm-design-book.jpg)

Even though AI produced most of the drafts, code, and setup (AI agents made 69 of the 86 changes to the app), the result doesn't feel "vibe coded" to me, meaning built by blindly accepting whatever AI produces. Almost every piece came from my decision after researching options together with AI agents. AI was great at executing tasks in parallel, but the decisions that shape a product were still mine:
- **Scope:** AI wanted to finish the shiny new 3.0 version. I cut scope and focused on a polished 2.3 instead
- **Taste:** AI made many new icons and introduced new but inconsistent colors. I pushed back and introduced a design book to align future design decisions
- **Quality control:** agents proposed every change, but none went in without my review. I also tested everything on a real phone
- **Human touch:** AI wrote the texts and translations, but Elisa and I reviewed the copy so both the app and the website sound more natural, not machine-translated

![Eesti Ilm app icon before and after](/images/what-ive-learned-while-shipping-my-app/eesti-ilm-icon-before-after.png)

I'm still not sure whether I'll ever monetize this app or just keep it as a playground for experiments. And this post isn't meant to promote it. What I really got out of that week was seeing the kind of product work I can do with AI today, and how much faster it is than ever before.

AI took away the busywork, and that made taste and experience more visible, not less. You still need someone who has used and built enough software to tell the difference between a comfortable product and unusable slop.

Feel free to explore things I made within this project:
- The app: [Eesti Ilm on the App Store](https://apps.apple.com/app/id1534551991)
- The website: [eestiilm.app](https://eestiilm.app)
- The design book: [Loojang](https://eestiilm.app/design/)
- Source code of the app: [Shiaulis/Eesti-Ilm](https://github.com/Shiaulis/Eesti-Ilm)
- Source code of the website: [Shiaulis/Website-eestiilm](https://github.com/Shiaulis/Website-eestiilm)
