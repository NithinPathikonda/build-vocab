# Databases

## Structure

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Schema | The structure of your data | "what tables I need" | Design the schema for a gym booking app and explain each table.
Relational database | Tables linked together, queried with SQL | "like Excel but better" | Use a relational database, PostgreSQL.
NoSQL | Databases without fixed tables | "flexible data" | Would NoSQL or SQL suit this data? Recommend one.
Primary key | Unique ID for each row | "each one needs an ID" | Use UUID primary keys.
Foreign key | Link to a row in another table | "connect orders to users" | Add a foreign key from orders to users.
One-to-many | One row relates to several | "a user has many posts" | Model users to posts as one-to-many.
Many-to-many | Both sides relate to several | "students and classes" | Model this as many-to-many with a join table.
Normalization | Storing each fact once | "same info everywhere" | Normalize this to third normal form.
Denormalization | Duplicating data for fast reads | "too many joins" | Denormalize the comment count onto posts.
Constraint | Rule the database enforces | "no duplicates" | Add a unique constraint on email.
Enum | Fixed list of allowed values | "only these statuses" | Make status an enum: draft, live, archived.
Migration | Versioned change to the schema | "add a column" | Write a reversible migration that adds phone to users.
Seed data | Starter data for development | "fill in some examples" | Write a seed script with 50 realistic products.
Soft delete | Marking as deleted but keeping it | "bring it back later" | Use soft delete with a deleted_at column.
Audit log | Record of who changed what | "who edited this?" | Add an audit log for price changes.

## Queries and speed

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
CRUD | Create, read, update, delete | "add, edit, remove" | Build CRUD for customers.
Query | A question asked of the database | "get me the data" | Write a query for the top 10 customers by revenue this month.
Join | Combining rows across tables | "show the user's name on the order" | Join orders with users in one query.
Aggregation | Totals, counts and averages | "add them all up" | Aggregate sales by week.
Index | Lookup structure that speeds queries | "search is slow" | Add an index for this query and show the plan before and after.
Query plan | How the database will run a query | "why is it slow?" | Run EXPLAIN ANALYZE and interpret the plan.
N+1 query | One query per item instead of one overall | "list page is slow" | Find and fix N+1 queries on this page.
Transaction | Changes that all succeed or all fail | "money left but never arrived" | Wrap the transfer in a transaction.
ACID | Guarantees for reliable transactions | "data must be safe" | This is financial data, so use an ACID database.
Deadlock | Two operations waiting on each other | "it froze" | Diagnose this deadlock and fix the lock order.
Full-text search | Searching words within text | "search the articles" | Add full-text search with ranking.
Vector database | Finds items by similar meaning | "search by meaning" | Store embeddings in a vector database such as pgvector.
ORM | Working with tables through code objects | "I don't want SQL" | Use an ORM, but write raw SQL for the report.
Connection pool | Reused database connections | "too many connections" | Add a connection pool sized for serverless.
Replication | Live copies of a database | "if it goes down" | Add a read replica for reports.
Sharding | Splitting data across servers | "too much data" | Do we need sharding yet? Check simpler options first.
Row-level security | Database limits which rows a user sees | "only their own data" | Add row-level security policies in Supabase for every table.
Backup and restore | Copies you can recover from | "what if I lose it?" | Set up daily backups and test a restore.
