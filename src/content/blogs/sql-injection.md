---
id: sql-injection
order: 4
title: Deep Dive into SQL injection in Modern ORMs
publishedDate: APRIL 14, 2026
readTime: 7 min read
category: WEB_SECURITY
summary: Why parameterized queries aren't a silver bullet. Exploring edge cases where modern ORMs fail and yield raw SQL exposure.
---
### ORMs and Blind Relational Confidence

Developers mistakenly believe that adopting Drizzle, Prisma, or Hibernate entirely shields them from SQL injection. This deep dive reveals when security barriers break down.

#### The Pitfall of Dynamic Raw Interpolation
Almost all ORMs allow developers to call raw SQL escapes when handling dynamic filters, sorting clauses, or complex aggregates. Consider the naive execution:

```typescript
// VULNERABLE: Direct interpolation inside a raw SQL template block
const column = req.query.sortBy; // Value: "name; DROP TABLE Users; --"
const query = db.execute(sql`SELECT * FROM users ORDER BY ${column}`);
```

#### Mitigating Dynamic Collation Vulnerabilities
Never trust input selectors directly inside raw blocks. Establish a rigorous white-listing pattern.

```typescript
// SECURE: Validating against a strict enum checklist before execution
const allowedColumns = ["id", "name", "created_at"];
const column = allowedColumns.includes(req.query.sortBy) ? req.query.sortBy : "id";
const query = db.execute(sql.raw(`SELECT * FROM users ORDER BY ${column}`));
```

#### Security Takeaways
Keep library packages audited regularly, and disable raw query blocks entirely if feasible.
