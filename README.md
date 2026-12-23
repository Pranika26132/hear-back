# Likely to hear back

A concept for Handshake's job search: sort jobs by how likely the employer is to answer you, not only by how likely you are to click.

**Live demo:** ADD YOUR LINK

![The job list sorted by "Likely to hear back"](cover.png)

## Why I picked this

TODO: two or three sentences in your own words. What happened when you applied and heard nothing? What did you do about it?

## The problem

Handshake says it ranks jobs by how likely a student is to view, save or apply ([source](https://support.joinhandshake.com/hc/en-us/articles/38856960612631-About-AI-powered-features-in-Handshake-for-students)). That finds jobs you'll like. It doesn't tell you whether the employer tends to answer, so you can spend an evening on applications that go nowhere.

## What it does

- Adds a second sort, **Likely to hear back**, next to **Recommended**
- Shows on every job how often the employer replies and how long it usually takes
- Explains the score for each job, so the order isn't a mystery
- Lets you hide employers who rarely reply

## How the ranking works

`score = your fit × chance of an answer × recent activity`

The code is in [`src/ranking.ts`](src/ranking.ts), with tests in [`src/ranking.test.ts`](src/ranking.test.ts).

| Decision | Reason |
| --- | --- |
| A "no" counts as an answer | The problem is silence, not rejection |
| It scores employers' behavior, not students' odds of being hired | Predicting who gets hired could repeat past bias |
| New employers start near average | One lucky or unlucky reply shouldn't decide their rank |
| Under 10 applicants shows "Not enough data yet" | A percentage from six people would mislead |
| Applications under 30 days old aren't counted | The employer may still be about to reply |

## What's faked

The student, the employers and every number are invented, in [`src/data.ts`](src/data.ts). "Recommended" uses made-up click scores in place of Handshake's real model. The sidebar links and the Apply button don't go anywhere.

## Limits and next steps

- The real version depends on employers keeping statuses up to date. One who replies by email would look silent, so replies outside Handshake would need to count too.
- Employers could game it with instant rejections. Reply time and quality would need watching.
- Sending everyone to the same responsive employers could swamp them, so the ranking may need to account for how many people have already applied.

## How I used AI

I used Claude to brainstorm ideas, write the code and draft this README. I chose the problem and this direction from the options we discussed. TODO: add what you changed yourself.

## Run it

```bash
npm install
npm run dev
npm test
```

Built with React, TypeScript and Vite. This is a student project and isn't affiliated with Handshake.
