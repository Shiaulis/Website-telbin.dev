---
title: "I needed a simple help desk, so I built one in a weekend"
description: "A volunteer organization needed one place for requests for help. Existing tools were too big or too expensive, so I built Murekast, a small open source help desk, in a weekend with AI agents."
pubDate: 2026-12-14
image: "/images/i-needed-a-simple-help-desk/request-form.png"
---

While helping a volunteer organization I'm a member of with websites and other technical questions, I noticed a need for one central place to deal with any technical issue a member might run into. And a way for other volunteers to respond and help, without disturbing the main office about minor issues.

## Why not an existing tool

My first thought was to find an existing help desk tool. I was sure there must be a good one. Apparently there are not many that fit a small organization. [Jira](https://www.atlassian.com/software/jira/service-management) can do it, but it is a lot of setup for a simple need. Tools like [Zendesk](https://www.zendesk.com) are overkill and cost a substantial amount of money. Some open source solutions look very outdated and are still full of excessive functionality.

What I wanted was simple: a form anyone can fill in without an account, one person who reads each request and passes it to the right person, and notifications by email. So I decided to spend a weekend on a proof of concept. I called it Murekast. The name is a word play in Estonian: *mure* is a worry and *kast* is a box, so it is a worry box.

Here is how it works:

- Someone fills in a form and confirms the request from their email.
- The responsible person (the operator) reads it and passes it to the right person.
- The right person (the handler) answers from the app, and the person who asked follows everything from a link in their email, with no account and no password.

<figure>
<img src="/images/i-needed-a-simple-help-desk/home.png" alt="Murekast demo home page" width="2400" height="1120">
<figcaption>The home page of the demo.</figcaption>
</figure>

<figure>
<img src="/images/i-needed-a-simple-help-desk/request-form.png" alt="Murekast request form" width="2400" height="2846">
<figcaption>The request form: topic, priority, contact, and what is wrong.</figcaption>
</figure>

<figure>
<img src="/images/i-needed-a-simple-help-desk/request-page.png" alt="Murekast request page" width="2400" height="1920">
<figcaption>The page a person gets back to from every email: the status and the messages.</figcaption>
</figure>

## From an idea to a plan

I started on Saturday afternoon with a basic idea described to an AI agent. Before any code, the agent interviewed me using [Matt Pocock's skills](https://github.com/mattpocock/skills): who sends requests, who answers them, what must never happen. After a couple of hours of brainstorming and aligning the documentation I had a design document, a short glossary of terms for the project, and the list of tickets the agent and I should work on to make things happen.

## A small stack

I used [Railway](https://railway.com) for hosting, since it is very AI friendly: the agent can deploy the app and read its logs by itself. For email I used [Lettermint](https://lettermint.co), which was suggested by [Claude](https://claude.com). Both keep the data in the EU. The rest of the stack was minimal: a simple site and a database.

## Two days of building

The first round took the agents a couple of hours. With some tweaks it was good enough to use as a basis, and on Sunday morning it was live.

<figure>
<img src="/images/i-needed-a-simple-help-desk/early-request-form.png" alt="Early version of the Murekast request form" width="2400" height="2410">
<figcaption>The request form on Saturday night, a few hours in. Compare it with the one above.</figcaption>
</figure>

The rest of the weekend I was constantly testing, refining and adding features: replying to a request straight from email, spam guards on the form, daily backups. I used a combination of Claude Fable and Claude Opus. My part was to make decisions, test on the real site and say what was wrong.

<figure>
<img src="/images/i-needed-a-simple-help-desk/board.png" alt="Murekast board with three requests" width="2400" height="1400">
<figcaption>The board: every request, who has it, and how long it has waited.</figcaption>
</figure>

I liked seeing how well the app worked on mobile devices out of the box. Even attaching a file worked nicely and needed only minor tweaks.

Everything connected to secrets I did by hand, so they don't end up in an AI transcript.

## A demo of my skills

I have been building mobile apps for ten years, and this project needed none of my iOS knowledge. But knowing version management and security best practices, knowing what questions to ask the AI and how to make a UI more user friendly helps to build the right tool:

- about 400 automatic tests cover most of the functionality
- the request form has spam protection
- emails that land in a person's mailbox have a low chance of being treated as spam
- the database can be backed up every day, and I tested that a backup can be restored
- secrets are not stored anywhere in plain text
- it works in Estonian and English

## Parked, open, and available

On Monday I stopped major development and published Murekast as an open source project under the MIT license. The code is on [GitHub](https://github.com/Shiaulis/murekast) and a demo is running at [murekast.telbin.dev](https://murekast.telbin.dev). It is parked until an organization needs its own system for requests. If that is you, or you need something specific to your own needs, let's have a talk: [book an intro call](https://fantastical.app/shiaulis/intro-call) or write to me at [andrius@telbin.dev](mailto:andrius@telbin.dev).

More on how I work with AI agents: [What I've learned while shipping my app with AI](/blog/what-ive-learned-while-shipping-my-app/).
