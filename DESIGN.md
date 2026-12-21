# Where the workflows diverge

## The risk

A single ranking function looks attractive because both products accept responses and return numbers. In a competition, weighting an answer by a competency could change a winner. In a course assessment, a one-point lead could overstate confidence. I treated the purpose of the result as the first decision.

```mermaid
flowchart TD
  A[Assessment link] --> B{Assessment kind}
  B -->|Aptitude| C[Build competency profile]
  C --> D[Compare fit and check uncertainty]
  D --> E[Private guidance]
  B -->|Competition| F[Mark eligible answers by subject]
  F --> G[Separate pending reviews]
  G --> H[Rank by marks and apply tie policy]
  H --> I[Public board with limited identity fields]
```

## Scoring decisions

| Decision | Course guidance | Competition |
|---|---|---|
| Input | Evidence across competencies | Answers grouped by subject |
| Calculation | Compare weighted profiles | Count each eligible correct response once |
| Uncertainty | Consider readiness, completeness and close alternatives | Separate responses awaiting a human decision |
| Equal results | Explain alternatives | Give equal marks the same position |
| Visibility | Keep individual recommendations private | Limit what the board reveals about participants |

The original implementation separates the scoring engines. Staff edits and administrative activity have an audit trail. Automated checks cover private-link exclusion and public display names. Hiding a link in a list alone cannot establish access control. A full review would also exercise server authorization for attempts, reports and exports.

## Worked example

A profile scores 92 in reasoning, 57 in coding and 42 in visual thinking. The demo's data analytics score is 0.60 × 92 + 0.30 × 57 + 0.10 × 42 = 76.5, rounded to 77. Web development returns 64, leaving a 13-point lead.

For course guidance, the demo checks readiness before comparing rounded scores. A top score below 55 triggers exploration. A gap below five suggests comparing the first two options. These thresholds illustrate a product decision and have no claim to psychometric validity.

For the exam, rank equals one plus the number of higher-scoring teams. The example assumes all teams share the same six eligible items. A real publication workflow needs a policy for unresolved reviews and incomparable denominators before results become final.

## Evidence from the original application

Four existing suites passed in a local, single-worker Vitest run.

| Suite | Tests passed |
|---|---:|
| Aptitude scoring | 11 |
| Recommendations | 8 |
| Competition scoring | 14 |
| Competition behavior | 13 |
| **Total** | **46** |

These checks cover selected scoring and visibility behavior. They do not establish deployment status, user adoption, security assurance or improved learner outcomes. The independent demo has its own executable tests in [test.cjs](test.cjs).

## Next design improvement

Store a version identifier for every published scoring configuration alongside each result. A reviewer could then reproduce a historical recommendation after weights change. Validate that behavior by scoring one profile under two configurations and replaying the first result from its saved version.
