# Two ways to score

**Damilare Keshinro · Full-stack engineering case study**

A learner needs a useful course suggestion. A competition entrant needs a mark they can reproduce. I worked on an assessment platform that supports both. The central engineering decision was where to let the two workflows diverge.

[Open the interactive example](index.html) · [Read the design review](DESIGN.md)

Download the folder and open **index.html** in a browser. The example runs offline without dependencies. GitHub's source viewer displays the file as code.

## Try it in one minute

1. Choose **Close match**. Data analytics and web development both score 77. The interface recommends comparing them. A list sorted alphabetically could make one option look more certain than the scores warrant.
2. Choose **Early learner**. A low top score leads to exploration even if another course scores lower.
3. Switch to **Competition**. Two teams have five marks. Their positions are 1, 1, 3 and 4. Change Science 3 to correct. Team 17 takes first place outright.
4. Change Science 3 to wrong, then blank. The mark stays at five while the unanswered count changes. The written response remains outside the six-mark total until review.

## Engineering scope

The original application used Next.js, TypeScript, Prisma, PostgreSQL, Tailwind CSS and Vitest. The work covered assessment delivery, scoring, course recommendations, administrative reporting and audit history. A type on each assessment determined which scoring and reporting rules applied.

This portfolio example is an independent browser implementation with invented scores, coefficients and teams. It demonstrates the decision boundaries. It contains no original source files, employer branding, database, question bank or participant records. The browser does not enforce authentication or provide production access control.

## Verification

Run `node test.cjs` with Node.js. The tests read the model directly from the local HTML file. Run only on a trusted copy.

- Eight focused checks cover leading tracks, uncertainty, low scores, boundaries and invalid input.
- All 729 combinations of correct, incorrect and unanswered responses across six questions are checked for totals, ordering, tie positions and separation from recommendations.
- Browser checks covered a close match, tied first place, a change to an outright winner, mode switching and reset.

[See the design review](DESIGN.md) for the distinction between application-level evidence and this example.
