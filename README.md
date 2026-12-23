# Likely to hear back

A concept for Handshake's job search: sort jobs by how likely the employer is to answer you, not only by how likely you are to click.

**Live demo:** https://pranika26132.github.io/hear-back/

![The job list sorted by "Likely to hear back"](cover.png)

## Why I picked this

I applied to several internships on Handshake, never heard back, and got discouraged enough to stop using it. Everyone says to apply to everything, but that doesn't feel realistic, and I couldn't tell if I was applying to the right things.

So I built a "Likely to hear back" sort for job search. It ranks jobs by how well they fit you, how often the employer replies and how recently they were active, and shows the reasons on every job. A "no" counts as an answer, because the problem is silence, not rejection. All data is made up. I used Claude to help brainstorm and write the code.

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

I came up with the idea and identified the problem myself, then used Claude to help write the code. I guided the development, made decisions about features and functionality, and worked through debugging and refining the app.

## Run it

```bash
npm install
npm run dev
npm test
```

Built with React, TypeScript and Vite. This is a student project and isn't affiliated with Handshake.
