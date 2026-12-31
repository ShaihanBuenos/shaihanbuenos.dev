---
whatItIs: "A personal finance app that reads card statements, bank statements and payslips with AI and shows where the money goes."
description: "The story of Out of the Rabbit Hole: a personal finance app that reads documents with AI, and the engineering decisions behind it."
---

## Engineering decisions

### The database is the source of truth, even when edited from outside

**The problem.** The data can change outside the app: a fix made by hand in the database, for example. If the app trusts the copy it holds in memory, its next write runs over that change.

**The choice.** Postgres is the source of truth. A trigger bumps a revision number on every write, wherever it comes from. Each change the app makes runs in a single transaction: it locks the revision, reloads the data if its copy is stale, writes only the rows that changed and retries on a deadlock. The tests cover edits made outside the app.

**What was ruled out.** The first design planned for MongoDB, and this one replaced it. With Postgres, the revision, the transactions and the constraints live in the database itself, not in the app's code.

**What I learned.** The memory of the app has to be a read copy and nothing more. That way, an edit made from outside shows up on the screen by itself, and the app never writes over it.

### The database constraints come from the types in the code

**The problem.** The values a field accepts are written in two places: the TypeScript types and the database constraints. When a new value lands in only one of them, the error shows up late, as a rejected write.

**The choice.** The `CHECK` constraints of the database are generated from the TypeScript union types. A helper, checked at compile time, makes the build fail if any member of a union is missing.

**What was ruled out.** Checking the values only in the app, which would skip whatever does not fit the types. The database and the screens would disagree until someone fixed the record.

**What I learned.** The compiler can protect the database too. The missing value shows up in the build, and not later, as a rejected write.

### The AI proposes, and I accept

**The problem.** A model that reads a statement can get a value wrong, and an error written straight to the database changes every number that depends on it.

**The choice.** The reading leaves the model as structured output, in a fixed schema, and no change the AI proposes is applied until I accept it. Once I do, the app shows which numbers moved. Every number is recomputed from the documents and a ledger of corrections, in time order. The model sits behind an interface, and the tests use a simulated model and an in-memory Postgres. That simulated model is what the AI reading was verified with: reading a real document, with an API key, has not been tested yet.

**What was ruled out.** Letting the model write what it read straight to the database.

**What I learned.** The schema of the structured output changes how the data is designed. With no optional fields, whatever is not in the document needs an agreed value, such as empty or zero.

![A conversation in the app: I say that a dinner was not delivery, and the AI proposes moving the purchase to another category. The amounts before and after are shown, with the buttons to apply it and to keep it as it is.](./proposal.png "A change proposed by the AI, waiting to be accepted. Made-up data; the app is in Portuguese.")

## How it was built

The code was written by AI agents, under the specification and the review I defined.

My part was to decide what to build, approve the design document, define how each part would be verified and decide the architecture. The agents chose the defaults I left open and logged each decision.

The app is written in TypeScript from the screen to the server, with the same data model in both, in React and Express. Postgres won over MongoDB for being simpler to run on a single machine: it has transactions without a replica set and keeps even the original files. The Anthropic SDK talks to the model, with structured output, so the reading comes out in the same format every time.

In the tests, Postgres runs in memory, without Docker. The tests cover the API routes, the database constraints, the edits made outside the app and every screen, on desktop and on phone. A demo runs with made-up data and without an API key.

![The spending of October by category: groceries, delivery, online shopping and electronics, each one with a bar and the comparison with the average of the three months before.](./spending.png "Where the money goes, by category. Made-up data; the app is in Portuguese.")
