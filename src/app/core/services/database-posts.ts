import { BlogPost } from '../models/Blog';

/** "Database internals" series. */
export const DATABASE_POSTS: BlogPost[] = [
  {
    slug: 'database-transactions-and-acid',
    title: 'Database Transactions and ACID',
    description:
      'What a transaction really is, why databases group queries into one unit of work, how BEGIN, COMMIT and ROLLBACK work, and why read-only transactions matter too.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2025-01-11',
    readingTime: '2 min',
    tags: ['Databases', 'Transactions', 'ACID'],
    cover: {
      src: '/images/blog/database-transactions-cover.svg',
      alt: 'Cover: A transaction as BEGIN, a few queries, then COMMIT',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'paragraph',
        text: '**Atomicity**, **Consistency**, **Isolation** and **Durability** are four critical properties of database systems. They are the building blocks, the first principles, that database systems are built on. Before looking at each one, we need the thing they all describe: the transaction.',
      },
      {
        type: 'heading',
        id: 'what-is-a-transaction',
        level: 2,
        text: 'What Is a Transaction?',
      },
      {
        type: 'paragraph',
        text: 'A **transaction** is a collection of queries treated as **one unit of work**.',
      },
      {
        type: 'paragraph',
        text: 'Why group queries at all? Because SQL is structured: data is spread across many tables, and it is very hard (sometimes impossible) to do everything you want in a single query. You need one or more queries to achieve what you logically want in your application.',
      },
      {
        type: 'paragraph',
        text: 'You begin a transaction, run your queries, and end the transaction. That is one unit of work. For example, an account deposit could be `SELECT`, `UPDATE`, `UPDATE`.',
      },
      {
        type: 'image',
        src: '/images/blog/transaction-lifespan.svg',
        alt: 'A transaction: BEGIN, then SELECT, UPDATE, UPDATE, ending in COMMIT or ROLLBACK',
        caption: 'A transaction starts with BEGIN and ends with either COMMIT or ROLLBACK.',
        width: 1200,
        height: 675,
      },
      {
        type: 'heading',
        id: 'transaction-lifespan',
        level: 2,
        text: 'The Transaction Lifespan',
      },
      {
        type: 'steps',
        items: [
          {
            title: '`BEGIN`',
            text: 'Tells the database you are about to start a brand new transaction with multiple queries in it.',
          },
          {
            title: 'Run your queries',
            text: 'Nothing you write is persisted yet.',
          },
          {
            title: '`COMMIT`',
            text: 'Persist all the changes made during the transaction to disk.',
          },
          {
            title: 'or `ROLLBACK`',
            text: 'Sometimes things do not go right. Rollback tells the database to forget every change made in the transaction and not persist any of them.',
          },
        ],
      },
      {
        type: 'paragraph',
        text: 'Every database does this differently, and each one optimizes for what its engineers cared about most: some optimize for crash recovery, others for fast commits (Postgres, for example).',
      },
      {
        type: 'callout',
        variant: 'danger',
        title: 'The scariest moment',
        text: 'Crashing during a commit: did it commit or not? If commits are fast, the chance of crashing during one is low. If commits are slow, or the transaction is large, that chance grows.',
      },
      {
        type: 'heading',
        id: 'read-only-transactions',
        level: 2,
        text: 'Read-Only Transactions',
      },
      {
        type: 'paragraph',
        text: 'Transactions are usually used to change data, but a **read-only transaction** is perfectly normal. Besides grouping work into one unit, a transaction can give you a **snapshot** of the data as of its start: “everything I read is based on the moment I began”.',
      },
      {
        type: 'paragraph',
        text: 'That is the power of transactional reads: if a concurrent transaction changes something, you do not care, because you want to be isolated from it.',
      },
      {
        type: 'paragraph',
        text: 'Next: what “all or nothing” really means. Read [Atomicity](/posts/atomicity-all-or-nothing).',
      },
    ],
  },
  {
    slug: 'atomicity-all-or-nothing',
    title: 'Atomicity: All or Nothing',
    description:
      'Why a transaction can never be half applied, what happens on failure or crash, and how databases trade off fast commits against fast rollbacks.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2025-01-17',
    readingTime: '2 min',
    tags: ['Databases', 'Transactions', 'ACID'],
    cover: {
      src: '/images/blog/atomicity-cover.svg',
      alt: 'Cover: Atomicity in databases',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'paragraph',
        text: '**Atomicity** means all queries in a transaction must succeed. It is the idea of a transaction being one unit of work that cannot be split:',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'If one query fails, all prior successful queries in the transaction should **roll back**.',
          'If the database goes down before a transaction commits, all prior successful queries in that transaction should **roll back**.',
        ],
      },
      {
        type: 'image',
        src: '/images/blog/atomicity-crash-mid-transfer.svg',
        alt: 'Account A is debited, the database crashes before account B is credited; atomicity rolls the debit back',
        caption:
          'Without atomicity, a crash mid-transfer loses money. With it, the debit is undone.',
        width: 1200,
        height: 675,
      },
      {
        type: 'heading',
        id: 'lack-of-atomicity',
        level: 2,
        text: 'Lack of Atomicity Leads to Inconsistency',
      },
      {
        type: 'paragraph',
        text: 'Account A has been debited, the database crashes, and account B has not been credited yet: the money just disappeared into thin air. That is really bad, because we lost data and the information is now **inconsistent**.',
      },
      {
        type: 'heading',
        id: 'optimistic-vs-in-memory',
        level: 2,
        text: 'Two Ways to Do the Work',
      },
      {
        type: 'table',
        headers: ['', 'Write to disk as you go', 'Keep changes in memory'],
        rows: [
          ['Assumes', 'you will commit (**optimistic**)', 'nothing until you commit'],
          ['Queries', 'slower: each write hits disk', 'fast: writes stay in memory'],
          ['`COMMIT`', 'fast: the work is already done', 'slow: flush everything to disk now'],
          ['`ROLLBACK`', 'slow: undo what was written', 'very fast: drop the in-memory changes'],
        ],
      },
      {
        type: 'heading',
        id: 'cleanup-after-crash',
        level: 2,
        text: 'Cleaning Up After a Crash',
      },
      {
        type: 'paragraph',
        text: 'If the database crashes while a transaction is running, the database is responsible for cleaning up the garbage on restart. Some databases will not even finish starting until that transaction has been rolled back.',
      },
      {
        type: 'quote',
        text: 'There is no right or wrong, there is always a trade-off.',
      },
      {
        type: 'paragraph',
        text: 'Next: what happens when several transactions run at the same time. Read [Isolation and read phenomena](/posts/isolation-and-read-phenomena).',
      },
    ],
  },
  {
    slug: 'isolation-and-read-phenomena',
    title: 'Isolation and Read Phenomena',
    description:
      'Dirty reads, non-repeatable reads, phantoms and lost updates, and the isolation levels that prevent them, with how Postgres, MySQL and others implement them.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2025-01-25',
    readingTime: '3 min',
    tags: ['Databases', 'Transactions', 'ACID', 'Concurrency'],
    cover: {
      src: '/images/blog/isolation-cover.svg',
      alt: 'Cover: Two concurrent transactions',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'paragraph',
        text: '**Isolation** is about running a transaction as if it were alone, even though other transactions run concurrently. When we fall short of that, we get **read phenomena**, and **isolation levels** exist to prevent them.',
      },
      {
        type: 'paragraph',
        text: 'When multiple transactions fight to read and write the same piece of data, concurrency issues can happen, and that is where isolation comes in. It is a critical and really underrated property: not many people truly understand its ramifications.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'The core question',
        text: 'Can my in-flight transaction see changes made by other transactions that are in flight, or that already finished? If I am reading, reading, reading… and another transaction commits a change, should I see it? It depends on what you want. There is no right or wrong answer.',
      },
      {
        type: 'heading',
        id: 'read-phenomena',
        level: 2,
        text: 'Read Phenomena',
      },
      {
        type: 'paragraph',
        text: 'Read phenomena are usually undesirable side effects, and they are among the nastiest things to debug.',
      },
      {
        type: 'heading',
        id: 'dirty-read',
        level: 3,
        text: 'Dirty Read',
      },
      {
        type: 'paragraph',
        text: 'Your in-flight transaction reads something another transaction wrote but **has not committed yet**. That value could still be rolled back, committed, or lost in a crash: “dirty” means written but not fully committed, so it might change.',
      },
      {
        type: 'image',
        src: '/images/blog/dirty-read.svg',
        alt: 'Dirty read: T1 reads a price that T2 wrote but later rolled back',
        caption: 'T1 reads 15, but T2 rolls back: T1 used a value that never existed.',
        width: 1200,
        height: 675,
      },
      {
        type: 'heading',
        id: 'non-repeatable-read',
        level: 3,
        text: 'Non-Repeatable Read',
      },
      {
        type: 'paragraph',
        text: 'Within the same transaction, you read a value, read it again later, and it has changed in the meantime. The value was not “repeatable” during your transaction, which can lead to unpredictable or incorrect results.',
      },
      {
        type: 'image',
        src: '/images/blog/non-repeatable-read.svg',
        alt: 'Non-repeatable read: T1 reads the same row twice and gets two different values',
        caption: 'Same row, same transaction, two different values.',
        width: 1200,
        height: 675,
      },
      {
        type: 'paragraph',
        text: 'Fixing this is expensive. Many databases do it with **MVCC** (multi-version concurrency control), because the database has to keep the original version of the row around:',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          '**Postgres** never changes a row in place: every update creates a new version of the row.',
          '**MySQL** and **Oracle** (and SQL Server) change the row in place, but keep the previous values in a separate **undo** area on disk.',
        ],
      },
      {
        type: 'heading',
        id: 'phantom-read',
        level: 3,
        text: 'Phantom Read',
      },
      {
        type: 'paragraph',
        text: 'Phantoms are rows you could not read because they did not exist yet. You run a range query, someone inserts a new row that matches your range, and when you run the same query again you get the new “phantom” row.',
      },
      {
        type: 'image',
        src: '/images/blog/phantom-read.svg',
        alt: 'Phantom read: a range query returns a new row inserted by another transaction',
        caption: 'The second range query returns a row that did not exist the first time.',
        width: 1200,
        height: 675,
      },
      {
        type: 'heading',
        id: 'lost-update',
        level: 3,
        text: 'Lost Update',
      },
      {
        type: 'paragraph',
        text: 'Another transaction overwrites what you wrote, so your write is simply lost. It is one of the nastiest problems, and it is usually solved with locks: **row-level locks** are very popular here.',
      },
      {
        type: 'image',
        src: '/images/blog/lost-update.svg',
        alt: 'Lost update: two transactions read 10, both write, and the first write is overwritten',
        caption: 'Both transactions read 10; the last write wins and the +5 disappears.',
        width: 1200,
        height: 675,
      },
      {
        type: 'paragraph',
        text: 'Reading back something you wrote yourself, inside your own transaction, is fine: you are in your own transaction. And always keep reads bounded with a `WHERE` clause.',
      },
      {
        type: 'heading',
        id: 'isolation-levels',
        level: 2,
        text: 'Isolation Levels',
      },
      {
        type: 'paragraph',
        text: 'You choose the level when you start a transaction:',
      },
      {
        type: 'code',
        language: 'sql',
        code: 'SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;',
      },
      {
        type: 'table',
        headers: ['Level', 'What a query can see', 'Notes'],
        rows: [
          [
            'Read uncommitted',
            'everything, committed or not: no isolation',
            'dirty reads possible. Rarely truly implemented (SQL Server and MySQL do; Postgres treats it as read committed). In theory fast, in practice not always.',
          ],
          [
            'Read committed',
            'only data committed by other transactions',
            'one of the most popular levels and the default in many databases; engines are often optimized for it',
          ],
          [
            'Repeatable read',
            'a row read once stays unchanged for the whole transaction',
            'invented to fix non-repeatable reads; has a cost',
          ],
          [
            'Snapshot',
            'only what was committed before the transaction started',
            'a snapshot of the database at that moment: no dirty, non-repeatable or phantom reads (write skew is still possible)',
          ],
          [
            'Serializable',
            'as if transactions ran one after another',
            'no concurrency anomalies; the strictest and most expensive',
          ],
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Each DBMS implements isolation differently',
        text: 'In Postgres, repeatable read is actually snapshot isolation (everything is versioned), which is why you do not get phantoms in Postgres repeatable read: the two levels behave the same there.',
      },
      {
        type: 'heading',
        id: 'pessimistic-vs-optimistic',
        level: 2,
        text: 'Pessimistic vs Optimistic Concurrency',
      },
      {
        type: 'table',
        headers: ['', 'Pessimistic', 'Optimistic'],
        rows: [
          [
            'How',
            'row, page or table **locks** to avoid lost updates',
            'usually no locks: track what changed and fail the transaction on conflict',
          ],
          [
            'On conflict',
            'other transactions wait',
            'the transaction fails and the user should retry',
          ],
          [
            'Cost',
            'lock management is expensive: the database must track every lock in memory (imagine locking 700,000 rows)',
            'no pending transactions, but retries',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'Isolation can also be expensive when you read a lot of rows. **Serializable** is usually implemented with optimistic concurrency control, but you can also get serial behaviour yourself with `SELECT … FOR UPDATE`.',
      },
      {
        type: 'paragraph',
        text: 'Next: consistency, in the data and in what you read. Read [Consistency in data and in reads](/posts/consistency-in-data-and-reads).',
      },
    ],
  },
  {
    slug: 'consistency-in-data-and-reads',
    title: 'Consistency in Data and in Reads',
    description:
      'The two kinds of consistency: data that respects the model, and reads that return the latest committed value, plus where eventual consistency fits.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2025-02-02',
    readingTime: '2 min',
    tags: ['Databases', 'ACID', 'Consistency', 'Replication'],
    cover: {
      src: '/images/blog/consistency-cover.svg',
      alt: 'Cover: A primary database and its replicas',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'paragraph',
        text: 'Consistency is one of the properties different database platforms trade off: some sacrifice it for speed, performance and scalability. It is **twofold**:',
      },
      {
        type: 'table',
        headers: ['', 'Consistency in data', 'Consistency in reads'],
        rows: [
          [
            'Question',
            'is what is on disk consistent with the data model?',
            'does a read return the latest committed value?',
          ],
          ['Scope', 'the persisted data', 'the system as a whole: shards, partitions, replicas'],
          [
            'Breaks when',
            'atomicity or isolation fail, or integrity rules are broken',
            'instances are out of sync, e.g. replication lag',
          ],
        ],
      },
      {
        type: 'heading',
        id: 'consistency-in-data',
        level: 2,
        text: 'Consistency in Data',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'It is **defined by the user**: you decide what a valid state looks like.',
          'It is enforced by **referential integrity** (foreign keys).',
          '**Atomicity ensures consistency**: if the database crashes while debiting an account and restarts with the account still debited, we lost money in the air. That is inconsistent, corrupted data.',
          '**Isolation ensures consistency**: with bad isolation, you read some data, read again and get different results. Your data might be correct, but it keeps changing under you.',
        ],
      },
      {
        type: 'heading',
        id: 'consistency-in-reads',
        level: 2,
        text: 'Consistency in Reads',
      },
      {
        type: 'paragraph',
        text: 'If you update a value to X and the database commits it, the next read after the commit must return X. If you commit a change, read immediately and do not see it, you are inconsistent: you read a value you were not supposed to get, and that affects the system as a whole.',
      },
      {
        type: 'image',
        src: '/images/blog/replica-read-inconsistency.svg',
        alt: 'Writing x = 2 to the primary, then reading x from a replica that has not caught up returns the old value',
        caption: 'The write is committed on the primary, but the replica has not received it yet.',
        width: 1200,
        height: 675,
      },
      {
        type: 'paragraph',
        text: 'The classic example: a primary database with several replicas. You write to the primary, it syncs the change to the replicas, and if you read from a replica in the meantime you might get the old value. Both relational and NoSQL databases suffer from this.',
      },
      {
        type: 'heading',
        id: 'eventual-consistency',
        level: 2,
        text: 'Eventual Consistency',
      },
      {
        type: 'paragraph',
        text: '**Eventual consistency** means: “I am not consistent right now, but I eventually will be”. Data will not be immediately consistent across all parts of the system, but it becomes consistent over time.',
      },
      {
        type: 'callout',
        variant: 'danger',
        title: 'It only applies to reads',
        text: 'If your data is corrupt and referential integrity is broken, there is no eventual consistency: it will never fix itself.',
      },
      {
        type: 'table',
        headers: ['Replication', 'Speed', 'Consistency'],
        rows: [
          ['Synchronous', 'slower: the commit waits for the replicas', 'strong consistency'],
          ['Asynchronous', 'faster: replicas catch up later', 'eventual consistency'],
        ],
      },
      {
        type: 'paragraph',
        text: 'Next: making committed data survive crashes. Read [Durability](/posts/durability-wal-os-cache-fsync).',
      },
    ],
  },
  {
    slug: 'durability-wal-os-cache-fsync',
    title: 'Durability: WAL, OS Cache and fsync',
    description:
      'What it takes for a committed transaction to survive a crash: write-ahead logs, snapshots, append-only files, the OS page cache and fsync.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2025-02-13',
    readingTime: '3 min',
    tags: ['Databases', 'ACID', 'Durability', 'PostgreSQL', 'Redis'],
    cover: {
      src: '/images/blog/durability-cover.svg',
      alt: 'Cover: Pages persisted to disk',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'paragraph',
        text: '**Durability** means that once data is committed, it will not be lost, even after a power failure or a crash: it is safely stored on non-volatile storage, like a disk.',
      },
      {
        type: 'paragraph',
        text: 'Anything we commit is stored. If I crash as a client after committing, or the database crashes right after the commit, when I come back I see my change. Being durable is one of the things a strong relational database must have.',
      },
      {
        type: 'paragraph',
        text: 'Committing takes time, and this is huge: the data and the data structures behind it (B-trees and so on) take time to persist. Disks are inherently slower than memory, so many databases play with durability: “I will write to memory, and occasionally snapshot to disk in the background”. Writes get faster; durability gets weaker. **Redis** does that.',
      },
      {
        type: 'heading',
        id: 'durability-techniques',
        level: 2,
        text: 'Durability Techniques',
      },
      {
        type: 'table',
        headers: ['Technique', 'How it works', 'Used by'],
        rows: [
          [
            '**Write-ahead log (WAL)**',
            'every change is written to a compact log and flushed to disk immediately; the data files are updated later, and after a crash the log is replayed to rebuild the state',
            'Postgres, MySQL and most relational databases',
          ],
          [
            '**Asynchronous snapshot**',
            'keep everything in memory and periodically snapshot it all to disk in the background',
            'Redis (RDB snapshots)',
          ],
          [
            '**Append-only file (AOF)**',
            'very similar to WAL: append every change to a file; a lightweight, fast way to persist, and the state can be rebuilt from it after a crash',
            'Redis',
          ],
        ],
      },
      {
        type: 'heading',
        id: 'why-a-wal',
        level: 2,
        text: 'Why a WAL?',
      },
      {
        type: 'paragraph',
        text: 'Writing everything to disk on each commit is expensive: indexes, data files, columns, rows, system tables… Write amplification would make commits slow. So databases persist a compressed description of the changes instead, the **WAL**: small segments that say “this value changed to this, that value changed to that”. Those segments must be persistent, because they are what tells the database what to change.',
      },
      {
        type: 'heading',
        id: 'the-os-cache',
        level: 2,
        text: 'The OS Cache Problem',
      },
      {
        type: 'paragraph',
        text: 'When a database asks the operating system to write to disk, the OS does something shady: it writes to its own **memory cache**, not to disk. It wants to batch writes and flush them together, because most apps write a lot and less IO is always better.',
      },
      {
        type: 'image',
        src: '/images/blog/os-cache-and-fsync.svg',
        alt: 'A write goes to the OS page cache and is flushed later; fsync forces the WAL to disk before the commit returns',
        caption: 'Without fsync, a "committed" write can still be sitting in RAM.',
        width: 1200,
        height: 675,
      },
      {
        type: 'callout',
        variant: 'danger',
        title: 'The database lied to us',
        text: 'The database asks the OS to write the WAL segments, the OS writes them to its cache and says “done”, so the database reports the transaction as committed. Then the machine crashes: the data was in RAM and is gone. The transaction said it was committed, but it was not durable.',
      },
      {
        type: 'paragraph',
        text: '**fsync** forces the OS to write straight to disk, bypassing the cache: “I do not trust you, flush these WAL changes to disk now”. It is slow, so databases have to use it smartly, because you want commits to be as fast as possible.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Why does the OS cache writes at all?',
        text: 'For most applications it is fine: saving a Word or Notepad file through the OS cache is OK, and crashes are rare. Databases are different: they must guarantee durability, so they bypass the cache, and they become slower as a result.',
      },
      {
        type: 'heading',
        id: 'durability-trade-off',
        level: 2,
        text: 'Trading Off Durability',
      },
      {
        type: 'paragraph',
        text: 'Many databases trade durability away because going through the physical disk is slower than writing to memory. Redis gives you a choice that even most relational databases do not: be fully durable, or “eventually durable”, where a few seconds of writes can be lost if you lose power or crash.',
      },
      {
        type: 'paragraph',
        text: 'Some people happily trade those few seconds for fast writes because their data is not critical, and in practice Redis rarely loses data because crashes are rare. But you cannot count on that.',
      },
      {
        type: 'quote',
        text: 'Anything that can go wrong will go wrong.',
        cite: 'Murphy’s law',
      },
      {
        type: 'paragraph',
        text: 'Next: how tables and indexes actually sit on disk. Read [How tables and indexes are stored on disk](/posts/how-tables-and-indexes-are-stored-on-disk).',
      },
    ],
  },
  {
    slug: 'how-tables-and-indexes-are-stored-on-disk',
    title: 'How Tables and Indexes Are Stored on Disk',
    description:
      'Row ids, pages, IO, the heap and indexes: the vocabulary you need to understand why some queries are fast and others are slow.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2025-03-15',
    readingTime: '3 min',
    tags: ['Databases', 'Indexing', 'PostgreSQL', 'MySQL', 'Performance'],
    cover: {
      src: '/images/blog/tables-and-indexes-on-disk-cover.svg',
      alt: 'Cover: Heap pages on disk',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'paragraph',
        text: 'To understand why a query is fast or slow, you need five words: row id, page, IO, heap and index.',
      },
      {
        type: 'heading',
        id: 'row-id',
        level: 2,
        text: 'Row ID',
      },
      {
        type: 'paragraph',
        text: 'Most databases do not work only with the fields you give them: they maintain their own system row identifier.',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'In **Postgres** it is the **tuple id** (`ctid`).',
          'In **MySQL** (InnoDB), the **primary key** plays that role.',
        ],
      },
      {
        type: 'heading',
        id: 'page',
        level: 2,
        text: 'Page',
      },
      {
        type: 'paragraph',
        text: 'Depending on the storage model (row or column), rows are stored and read in logical **pages**: fixed-size blocks of bytes on disk and in memory. A page can fit many rows, depending on the size of their columns.',
      },
      {
        type: 'list',
        ordered: false,
        items: ['**Postgres** pages are 8 KB.', '**MySQL** (InnoDB) pages are 16 KB.'],
      },
      {
        type: 'paragraph',
        text: 'A database does not read a single row. RAM is byte-addressable (“give me the byte at this address”), but **disk reads pages**. One IO returns one or more pages depending on the disk, the partition, the OS and other factors. On disk, pages are just ones and zeros with a start and an end that the database defines, and how many pages a query pulls is exactly what makes it fast or slow.',
      },
      {
        type: 'heading',
        id: 'io',
        level: 2,
        text: 'IO',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'An IO is a read request to the disk.',
          'The fewer IOs a query makes, the faster it is: we always try to minimize them.',
          'An IO fetches one page or more; it can never fetch a single row. You get the other rows of the page for free.',
          'Some IOs are served by the **OS cache** instead of the disk.',
        ],
      },
      {
        type: 'image',
        src: '/images/blog/heap-pages-and-index.svg',
        alt: 'An index entry points to a row id, which tells the database which heap page to read',
        caption: 'The index tells the database exactly which page of the heap to read.',
        width: 1200,
        height: 675,
      },
      {
        type: 'heading',
        id: 'heap',
        level: 2,
        text: 'Heap',
      },
      {
        type: 'paragraph',
        text: 'The **heap** is the collection of pages that holds everything about the table. Traversing it is expensive because we must read a lot of data to find what we want. That is why we need indexes: they tell us exactly which page(s) of the heap to pull.',
      },
      {
        type: 'heading',
        id: 'index',
        level: 2,
        text: 'Index',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'An index is a separate data structure with **pointers** into the heap: it stores the row id, and the row id says which heap page to pull.',
          'It holds part of the data and is used to search quickly. You can index one or more columns, but only index what you search on.',
          'Indexes are usually **B-trees**. Once you find a value in the index, you go to the heap to fetch the rest of the row.',
          'The index is stored as pages too, so reading it also costs IO. The smaller the index, the more of it fits in memory, and the faster the search.',
          'Some databases, like Postgres, can also run a query with **parallel workers**.',
        ],
      },
      {
        type: 'heading',
        id: 'clustered-index',
        level: 2,
        text: 'Clustered Indexes',
      },
      {
        type: 'paragraph',
        text: 'The heap is normally unordered, but it can be organized around a single index: a **clustered index**, or **index-organized table**. That has pros and cons.',
      },
      {
        type: 'table',
        headers: ['', 'MySQL (InnoDB)', 'Postgres'],
        rows: [
          [
            'Primary key',
            'always a **clustered index**: the table is organized around it',
            'just another **secondary index**',
          ],
          ['Other indexes point to', 'the primary key value', 'the tuple id in the heap'],
          [
            'Watch out for',
            'the primary key’s data type: random keys scatter writes',
            'every index is updated when a row changes',
          ],
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Random UUIDs as a clustered key',
        text: 'Truly random UUIDs kill write performance in a clustered index: the table must stay ordered by the key, so each insert lands in a random page, and that scattershot is very expensive. More in [How UUIDs in B+tree indexes affect performance](/posts/uuids-in-btree-indexes).',
      },
      {
        type: 'paragraph',
        text: 'Next: storing rows versus storing columns. Read [Row vs column-oriented databases](/posts/row-vs-column-oriented-databases).',
      },
    ],
  },
  {
    slug: 'row-vs-column-oriented-databases',
    title: 'Row vs Column-Oriented Databases',
    description:
      'How the same table is laid out on disk by row stores and column stores, and why one wins for transactions and the other for analytics.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2025-04-01',
    readingTime: '2 min',
    tags: ['Databases', 'Storage', 'Performance', 'OLAP'],
    cover: {
      src: '/images/blog/row-vs-column-databases-cover.svg',
      alt: 'Cover: A table grid with one column highlighted',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'image',
        src: '/images/blog/row-vs-column-storage.svg',
        alt: 'The same three rows stored row by row versus column by column',
        caption: 'Row stores keep each row together; column stores keep each column together.',
        width: 1200,
        height: 675,
      },
      {
        type: 'heading',
        id: 'row-oriented',
        level: 2,
        text: 'Row-Oriented Databases',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'Tables are stored **row by row** on disk.',
          'A single IO fetches multiple rows with **all their columns**: the disk controller reads in blocks, not bit by bit.',
          'Finding one row without an index needs many IOs, e.g. a sequential scan over the whole table.',
          'The database can link a sequence to a row id (“id 1 is at row id 1001”) and jump straight to that row without reading the others.',
        ],
      },
      {
        type: 'table',
        headers: ['Query', 'Row store'],
        rows: [
          [
            '`SELECT *` for one row',
            'very cheap: all columns arrive with the same IO. (`SELECT *` is often bad, but it depends; with indexes, do less of it.)',
          ],
          [
            'Huge rows',
            'a row can span several blocks; the database reads the first one, then only the blocks holding the columns you asked for',
          ],
          [
            '`SUM(salary)` over the table',
            'reads almost the entire table to use a tiny part of it: inefficient (not necessarily “slow”, depends what you mean by slow)',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'Databases can soften this by reading many blocks asynchronously (Postgres uses parallel workers), but you are still hitting the disk, and every time you hit the disk, a duck dies.',
      },
      {
        type: 'heading',
        id: 'column-oriented',
        level: 2,
        text: 'Column-Oriented Databases',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'Tables are stored **column by column** on disk.',
          'A single IO fetches one or more columns for many rows.',
          'Fewer IOs to read many values of one column; more IOs to work with many columns.',
          'Example: “the first 100 salaries” is extremely efficient: go to where the salary column lives and walk through it.',
          'Great for **OLAP** (online analytical processing).',
        ],
      },
      {
        type: 'table',
        headers: ['Trait', 'Column store'],
        rows: [
          ['Row id', 'very important: it is duplicated in every column'],
          [
            'Delete or update a row',
            'touches every column file: lots of disk thrashing, worse with many columns',
          ],
          ['Duplicate values', 'compress extremely well (e.g. many people with the same salary)'],
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Related: B-tree deduplication',
        text: 'Row stores borrow a similar idea for indexes: since Postgres 13, B-tree indexes store repeated keys only once (deduplication).',
      },
      {
        type: 'table',
        headers: ['Pick', 'When'],
        rows: [
          ['Row store', 'transactional workloads (OLTP): read and write whole rows, by key'],
          ['Column store', 'analytics (OLAP): aggregate a few columns over many rows'],
        ],
      },
      {
        type: 'paragraph',
        text: 'Next: what a primary key does to the table. Read [Primary key vs secondary key](/posts/primary-key-vs-secondary-key).',
      },
    ],
  },
  {
    slug: 'primary-key-vs-secondary-key',
    title: 'Primary Key vs Secondary Key',
    description:
      'Clustering a table around its primary key versus keeping a separate secondary index, and why random primary keys hurt.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2025-06-22',
    readingTime: '2 min',
    tags: ['Databases', 'Indexing', 'MySQL', 'PostgreSQL'],
    cover: {
      src: '/images/blog/primary-vs-secondary-key-cover.svg',
      alt: 'Cover: A B-tree index',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'heading',
        id: 'primary-key-clustering',
        level: 2,
        text: 'Primary Key: Clustering',
      },
      {
        type: 'paragraph',
        text: 'Adding a **primary key** **clusters** the table: the table is organized around that key to keep it in order. Oracle calls it an **IOT** (index-organized table); other databases call it a **clustered index**.',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'Keeping the order has an extra cost on writes.',
          'The payoff is speed, especially for **range queries**: asking for ids 1 to 9 can be almost a single IO.',
          'Random keys like UUIDs are a bad primary key here: inserts jump all over the heap and lose the benefit of the database’s memory caching.',
        ],
      },
      {
        type: 'image',
        src: '/images/blog/clustered-vs-secondary-index.svg',
        alt: 'Clustered index: the table is stored in key order; secondary index: a separate sorted structure points into an unordered heap',
        caption:
          'Clustered: the table itself is ordered. Secondary: the table is a jumbled heap with a separate, ordered index.',
        width: 1200,
        height: 675,
      },
      {
        type: 'heading',
        id: 'secondary-key',
        level: 2,
        text: 'Secondary Key',
      },
      {
        type: 'paragraph',
        text: 'With a **secondary index**, the table stays a jumbled mess, and you maintain an additional, ordered structure outside of it: the index. To search, you go to the secondary index, find the matches, collect the pages they point to, then read those pages.',
      },
      {
        type: 'table',
        headers: ['Database', 'Behaviour'],
        rows: [
          [
            'MySQL',
            'you must have a primary key (you get a sequential one for free if you do not define it), and the table is clustered around it',
          ],
          ['Oracle', 'index-organized tables are optional'],
          ['Postgres', 'all indexes are secondary indexes: there is no clustered primary index'],
        ],
      },
      {
        type: 'paragraph',
        text: 'Next: your first indexes and query plans. Read [Getting started with indexing](/posts/getting-started-with-indexing).',
      },
    ],
  },
  {
    slug: 'getting-started-with-indexing',
    title: 'Getting Started with Indexing',
    description:
      'Index scans, index-only scans and full table scans on a real table, and why having an index does not mean the database will use it.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2025-07-04',
    readingTime: '2 min',
    tags: ['Databases', 'Indexing', 'PostgreSQL', 'Performance'],
    cover: {
      src: '/images/blog/getting-started-with-indexing-cover.svg',
      alt: 'Cover: A B-tree index',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'paragraph',
        text: 'An **index** is a data structure you build on top of an existing table. It analyzes and summarizes the table to create shortcuts, so you can search efficiently. The two main families are **B-tree** and **LSM-tree** indexes, and every primary key gets a B-tree index by default.',
      },
      {
        type: 'heading',
        id: 'index-only',
        level: 2,
        text: 'Querying a Value That Is in the Index',
      },
      {
        type: 'code',
        language: 'sql',
        code: 'EXPLAIN ANALYZE SELECT id FROM employees WHERE id = 2000;',
      },
      {
        type: 'paragraph',
        text: 'Example output (illustrative: your costs and row counts will differ):',
      },
      {
        type: 'code',
        language: 'text',
        code: 'Index Only Scan using employees_pkey on employees  (cost=0.43..8.45 rows=1 width=4)\n  Index Cond: (id = 2000)\n  Heap Fetches: 0\nPlanning Time: 0.06 ms\nExecution Time: 0.04 ms',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'It scanned the index, which is much faster because an index is always smaller than the table.',
          '`Heap Fetches: 0`: the only column we selected, `id`, is in the index, so the database never visited the heap. This is an **index-only scan**, the sweetest query for a database engineer.',
          '`Planning Time` is the time spent deciding how to run the query, for example whether to use the index or scan the table.',
        ],
      },
      {
        type: 'heading',
        id: 'index-scan',
        level: 2,
        text: 'Querying a Column That Is Not in the Index',
      },
      {
        type: 'code',
        language: 'sql',
        code: 'EXPLAIN ANALYZE SELECT name FROM employees WHERE id = 5000;',
      },
      {
        type: 'paragraph',
        text: 'Slower: the id is found in the index, but `name` is not in it, so the database must jump to the table row on disk.',
      },
      {
        type: 'heading',
        id: 'full-table-scan',
        level: 2,
        text: 'Filtering on a Column Without an Index',
      },
      {
        type: 'code',
        language: 'sql',
        code: "EXPLAIN ANALYZE SELECT id, name FROM employees WHERE name = 'Zs';",
      },
      {
        type: 'paragraph',
        text: 'Very slow: `name` has no index, so the only way is to go one by one through the table, a **sequential scan**, also called a **full table scan**. Avoid it as much as possible.',
      },
      {
        type: 'code',
        language: 'sql',
        code: "EXPLAIN ANALYZE SELECT id, name FROM employees WHERE name LIKE '%Zs%';",
      },
      {
        type: 'paragraph',
        text: 'The worst one: it literally goes through every row and does pattern matching.',
      },
      {
        type: 'heading',
        id: 'adding-an-index',
        level: 2,
        text: 'Adding an Index',
      },
      {
        type: 'code',
        language: 'sql',
        code: 'CREATE INDEX employees_name ON employees(name);',
      },
      {
        type: 'paragraph',
        text: 'This takes a while: the database reads every row and builds the B-tree.',
      },
      {
        type: 'code',
        language: 'sql',
        code: "EXPLAIN ANALYZE SELECT id, name FROM employees WHERE name LIKE '%Zs%';",
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Still slow',
        text: 'The index cannot help: you are not asking for a value, you are asking for an expression (`%Zs%`), and a B-tree cannot be searched with a pattern that starts with a wildcard. Postgres may still speed it up with a **parallel sequential scan**, which not all databases do.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'An index is not a promise',
        text: 'Having an index does not mean the database will use it. The planner decides. As the engineer running the queries, it is up to you to write queries, and sometimes give hints, that let the database use the index.',
      },
      {
        type: 'paragraph',
        text: 'Next: reading what the planner decided. Read [Reading query plans with EXPLAIN](/posts/reading-query-plans-with-explain).',
      },
    ],
  },
  {
    slug: 'reading-query-plans-with-explain',
    title: 'Reading Query Plans with EXPLAIN',
    description:
      'What sequential scans, costs, rows and width mean in a Postgres EXPLAIN output, and what they tell you about a query.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2025-07-17',
    readingTime: '2 min',
    tags: ['Databases', 'PostgreSQL', 'Performance', 'Query Planner'],
    cover: {
      src: '/images/blog/explain-query-plans-cover.svg',
      alt: 'Cover: A query plan tree',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'code',
        language: 'sql',
        code: 'EXPLAIN SELECT * FROM grades;',
      },
      {
        type: 'paragraph',
        text: 'Example output (illustrative: your costs and row counts will differ):',
      },
      {
        type: 'code',
        language: 'text',
        code: 'Seq Scan on grades  (cost=0.00..289025.15 rows=12141215 width=31)',
      },
      {
        type: 'paragraph',
        text: 'The **query plan** is a **sequential scan**, the equivalent of a **full table scan** in other databases: you select everything with no filter, so the database goes straight to the heap and fetches everything. Postgres sometimes runs it as a **parallel scan** with several workers.',
      },
      {
        type: 'image',
        src: '/images/blog/explain-plan-anatomy.svg',
        alt: 'A plan line split into operation, startup cost, total cost, estimated rows and row width',
        caption: 'Every plan node has the same anatomy.',
        width: 1200,
        height: 675,
      },
      {
        type: 'table',
        headers: ['Field', 'Meaning'],
        rows: [
          [
            '`cost` first number',
            '**startup cost**: estimated work before the first row can be returned. It matters when you want the first row fast (e.g. with `LIMIT`); it is high when the database must sort or aggregate first.',
          ],
          ['`cost` second number', '**total cost**: estimated work to finish the whole operation.'],
          [
            '`rows`',
            'an **estimate** of how many rows will be fetched, based on statistics. Not accurate, but quick.',
          ],
          ['`width`', 'the average size of one row, in bytes: the sum of the selected columns.'],
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Estimates are useful on their own',
        text: 'If you only need an approximate count, like likes on a post, the planner’s estimate is often enough. `SELECT COUNT(*)` physically counts every row, and on a billion rows that kills your performance.',
      },
      {
        type: 'heading',
        id: 'order-by',
        level: 2,
        text: 'Sorting',
      },
      {
        type: 'code',
        language: 'sql',
        code: 'EXPLAIN SELECT * FROM grades ORDER BY g;',
      },
      {
        type: 'paragraph',
        text: 'Postgres has some work to do before returning the first row: the sort by `g`. It is cheap here because there is an index on `g`, and an index is already sorted.',
      },
      {
        type: 'code',
        language: 'sql',
        code: 'EXPLAIN SELECT * FROM grades ORDER BY name;',
      },
      {
        type: 'paragraph',
        text: '`name` has no index, so the database must pull everything from the heap and sort it: a high startup cost.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Read plans from the bottom up',
        text: 'The deepest node runs first; its rows flow up to the nodes above it.',
      },
      {
        type: 'heading',
        id: 'width',
        level: 2,
        text: 'Watch the Width',
      },
      {
        type: 'code',
        language: 'sql',
        code: 'EXPLAIN SELECT id FROM grades;\nEXPLAIN SELECT name FROM grades;',
      },
      {
        type: 'paragraph',
        text: 'Be careful with `width`, especially when results go over the wire to your backend: the bigger it is, the more network and TCP packets you use. Do not `SELECT *` a blob column you never use.',
      },
      {
        type: 'code',
        language: 'sql',
        code: 'EXPLAIN SELECT * FROM grades WHERE id = 10;',
      },
      {
        type: 'paragraph',
        text: 'With a filter on an indexed column, the plan switches to an index scan. The next post compares the three ways a database can read rows. Read [Index scan vs bitmap scan vs table scan](/posts/index-scan-vs-bitmap-scan-vs-table-scan).',
      },
    ],
  },
  {
    slug: 'index-scan-vs-bitmap-scan-vs-table-scan',
    title: 'Index Scan vs Bitmap Index Scan vs Table Scan',
    description:
      'How Postgres chooses between an index scan, a sequential scan and a bitmap index scan, and why random access to the heap is the deciding cost.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2025-07-26',
    readingTime: '2 min',
    tags: ['Databases', 'PostgreSQL', 'Indexing', 'Performance'],
    cover: {
      src: '/images/blog/index-vs-bitmap-vs-table-scan-cover.svg',
      alt: 'Cover: A bitmap of heap pages',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'table',
        headers: ['Scan', 'Used when', 'How'],
        rows: [
          [
            '**Index scan**',
            'few rows match',
            'search the index, then jump to the heap for each match (random access)',
          ],
          [
            '**Bitmap index scan**',
            'a moderate number of rows match',
            'collect matching pages in a bitmap, then read each page once',
          ],
          ['**Sequential scan**', 'most of the table matches', 'read the heap from start to end'],
        ],
      },
      {
        type: 'heading',
        id: 'index-scan',
        level: 2,
        text: 'Index Scan',
      },
      {
        type: 'code',
        language: 'sql',
        code: 'EXPLAIN SELECT name FROM grades WHERE id = 1000;',
      },
      {
        type: 'paragraph',
        text: 'An index scan on the primary key using an **index condition**. Once the row is found, the database goes back to the table to fetch `name`.',
      },
      {
        type: 'code',
        language: 'sql',
        code: 'EXPLAIN SELECT name FROM grades WHERE id < 100;',
      },
      {
        type: 'paragraph',
        text: 'Still an index scan: walking the B-tree for `id < 100` is very quick, and for each match the database jumps to the heap page holding that row. That jump is called **random access**.',
      },
      {
        type: 'heading',
        id: 'sequential-scan',
        level: 2,
        text: 'Sequential Scan',
      },
      {
        type: 'code',
        language: 'sql',
        code: '-- 5 million rows\nEXPLAIN SELECT name FROM grades WHERE id > 100;',
      },
      {
        type: 'paragraph',
        text: 'Postgres knows from its statistics (`ANALYZE grades`) that almost every row matches. Scanning the index and jumping to the heap for nearly every row would be extremely expensive random access, so it scans the table sequentially instead, which is far cheaper.',
      },
      {
        type: 'heading',
        id: 'bitmap-index-scan',
        level: 2,
        text: 'Bitmap Index Scan',
      },
      {
        type: 'paragraph',
        text: 'The compromise: not enough rows to justify a full table scan, but too many to jump to the heap for each one.',
      },
      {
        type: 'code',
        language: 'sql',
        code: 'EXPLAIN SELECT name FROM grades WHERE g > 95;',
      },
      {
        type: 'image',
        src: '/images/blog/bitmap-index-scan.svg',
        alt: 'Bitmap index scan: index matches set bits for heap pages, then the heap pages are fetched once and rechecked',
        caption: 'Matches are collected per page first, then each heap page is read once.',
        width: 1200,
        height: 675,
      },
      {
        type: 'steps',
        items: [
          {
            title: 'Build a bitmap',
            text: 'An array of bits where bit n stands for heap page n.',
          },
          {
            title: 'Scan the index',
            text: 'For each entry that satisfies `g > 95`, set the bit of its page instead of jumping to the heap. A match on page 9 sets bit 9.',
          },
          {
            title: 'Visit the heap once',
            text: 'Read every page whose bit is set, in one pass.',
          },
          {
            title: 'Recheck',
            text: 'A page can contain rows that do not match, so the condition is rechecked and those rows are dropped.',
          },
        ],
      },
      {
        type: 'heading',
        id: 'combining-bitmaps',
        level: 2,
        text: 'Combining Bitmaps',
      },
      {
        type: 'code',
        language: 'sql',
        code: 'EXPLAIN SELECT name FROM grades WHERE g > 95 AND id < 10000;',
      },
      {
        type: 'paragraph',
        text: 'The beauty of bitmaps: Postgres runs a bitmap index scan on `g` and another on the primary key, then **AND**s the two bitmaps. Any page missing from either bitmap is never visited, because it cannot satisfy both conditions.',
      },
      {
        type: 'paragraph',
        text: 'Next: keeping the heap out of the picture entirely. Read [Key vs non-key column indexes](/posts/key-vs-non-key-column-indexes).',
      },
    ],
  },
  {
    slug: 'key-vs-non-key-column-indexes',
    title: 'Key vs Non-Key Column Indexes',
    description:
      'Using INCLUDE columns to turn index scans into index-only scans, plus VACUUM, hint bits and the cost of bigger indexes.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2025-08-31',
    readingTime: '2 min',
    tags: ['Databases', 'PostgreSQL', 'Indexing', 'Performance'],
    cover: {
      src: '/images/blog/key-vs-non-key-indexes-cover.svg',
      alt: 'Cover: A B-tree index',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'paragraph',
        text: 'A **non-key column** is a column you add to an index not to search on it, but to **include** it, so the query never has to go to the table: everything it needs is already in the index.',
      },
      {
        type: 'heading',
        id: 'no-index',
        level: 2,
        text: 'Without an Index',
      },
      {
        type: 'code',
        language: 'sql',
        code: 'EXPLAIN ANALYZE SELECT id, g FROM students WHERE g > 80 AND g < 95 ORDER BY g DESC;',
      },
      {
        type: 'paragraph',
        text: 'A sequential scan: there is no index on `g`.',
      },
      {
        type: 'code',
        language: 'sql',
        code: 'EXPLAIN ANALYZE SELECT id, g FROM students WHERE g > 80 AND g < 95 ORDER BY g DESC LIMIT 1000;',
      },
      {
        type: 'paragraph',
        text: 'With `LIMIT`, a sequential scan is not necessarily faster, because it does not know where the matching rows are and must search until it finds them (here it still saved 3 seconds by stopping at 1,000 students).',
      },
      {
        type: 'heading',
        id: 'key-index',
        level: 2,
        text: 'With an Index on g',
      },
      {
        type: 'code',
        language: 'sql',
        code: 'CREATE INDEX g_index ON students(g);\nEXPLAIN ANALYZE SELECT id, g FROM students WHERE g > 80 AND g < 95 ORDER BY g DESC;',
      },
      {
        type: 'paragraph',
        text: 'An **index scan backward**, because of `ORDER BY … DESC`. Indexes are ordered by default (and databases love ordered things, they are predictable): in a B+tree, all matching values sit next to each other. But `id` is not in the index, so each match still visits the heap.',
      },
      {
        type: 'heading',
        id: 'include',
        level: 2,
        text: 'With id as a Non-Key Column',
      },
      {
        type: 'code',
        language: 'sql',
        code: 'CREATE INDEX g_index ON students(g) INCLUDE (id);\nEXPLAIN ANALYZE SELECT id, g FROM students WHERE g > 80 AND g < 95 ORDER BY g DESC;',
      },
      {
        type: 'callout',
        variant: 'success',
        title: 'Index-only scan',
        text: '`Heap Fetches: 0`: both `g` and `id` are in the index, so the table is never touched.',
      },
      {
        type: 'heading',
        id: 'vacuum',
        level: 2,
        text: 'VACUUM and Visibility',
      },
      {
        type: 'paragraph',
        text: 'Even a `SELECT` in Postgres sometimes writes, to update visibility information (**hint bits**). For index-only scans to skip the heap, Postgres needs an up-to-date visibility map, which `VACUUM` maintains:',
      },
      {
        type: 'code',
        language: 'sql',
        code: 'VACUUM (VERBOSE) students;',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'It reports problems, such as dead rows it had to remove.',
          'It updates pages, the visibility map and more, getting the table ready to be read efficiently.',
          'Once you update, insert or delete rows, you need to vacuum again. Autovacuum runs by default, but running it yourself is sometimes worth it.',
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Bigger is not free',
        text: 'The larger your table, the more non-key indexes pay off. But every included column makes the index bigger, and if it no longer fits in memory it lives on disk, costing IO. Ideally, an index fits entirely in memory.',
      },
      {
        type: 'paragraph',
        text: 'Next: the two scans side by side. Read [Index scan vs index-only scan](/posts/index-scan-vs-index-only-scan).',
      },
    ],
  },
  {
    slug: 'index-scan-vs-index-only-scan',
    title: 'Index Scan vs Index-Only Scan',
    description:
      'The difference between finding a row through an index and answering the query from the index alone, and the cost of covering indexes.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2025-09-09',
    readingTime: '2 min',
    tags: ['Databases', 'PostgreSQL', 'Indexing', 'Performance'],
    cover: {
      src: '/images/blog/index-only-scan-cover.svg',
      alt: 'Cover: A B-tree index',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'code',
        language: 'sql',
        code: 'EXPLAIN ANALYZE SELECT name FROM grades WHERE id = 7;',
      },
      {
        type: 'paragraph',
        text: 'A **sequential scan**: there is no index on the table yet.',
      },
      {
        type: 'code',
        language: 'sql',
        code: 'CREATE INDEX id_idx ON grades(id);\nEXPLAIN ANALYZE SELECT name FROM grades WHERE id = 7;',
      },
      {
        type: 'paragraph',
        text: 'An **index scan** on `id = 7`, followed by a trip back to the table to fetch `name`, because `name` is not in the index.',
      },
      {
        type: 'table',
        headers: ['', 'Index scan', 'Index-only scan'],
        rows: [
          ['Searches', 'the index', 'the index'],
          [
            'Then',
            'visits the heap for the other columns',
            'nothing: every selected column is in the index',
          ],
          ['Heap fetches', 'one per matching row', '0'],
          [
            'Needs',
            'an index on the filtered column',
            'the selected columns in the index too (key or `INCLUDE`)',
          ],
        ],
      },
      {
        type: 'callout',
        variant: 'success',
        title: 'The jackpot',
        text: 'If you can shape your application queries so they become index-only scans, you hit the jackpot.',
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'But watch the index size',
        text: 'Including non-key columns grows the index. On a large index that can be really bad: the bigger the index, the more pages a search must fetch, and the slower it gets.',
      },
      {
        type: 'paragraph',
        text: 'Next: queries that filter on several columns. Read [Combining database indexes](/posts/combining-database-indexes).',
      },
    ],
  },
  {
    slug: 'combining-database-indexes',
    title: 'Combining Database Indexes for Better Performance',
    description:
      'Single-column indexes versus a composite index for AND and OR queries, and why the left-most column of a composite index matters.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2025-10-20',
    readingTime: '2 min',
    tags: ['Databases', 'PostgreSQL', 'Indexing', 'Performance'],
    cover: {
      src: '/images/blog/combining-indexes-cover.svg',
      alt: 'Cover: A B-tree index',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'heading',
        id: 'two-single-column-indexes',
        level: 2,
        text: 'Two Single-Column Indexes',
      },
      {
        type: 'code',
        language: 'sql',
        code: 'CREATE INDEX ON test(a);\nCREATE INDEX ON test(b);',
      },
      {
        type: 'table',
        headers: ['Query', 'Plan', 'Why'],
        rows: [
          [
            '`WHERE a = 70`',
            'bitmap index scan',
            '`c` is not in the index, so the heap must be visited',
          ],
          [
            '`WHERE a = 70 LIMIT 2`',
            'index scan',
            'only 2 rows: not worth the overhead of building a bitmap',
          ],
          ['`WHERE b = 100`', 'bitmap index scan', 'same as `a`'],
          [
            '`WHERE a = 100 AND b = 200`',
            'bitmap index scan on both, then **AND**',
            'pages missing from either bitmap are skipped',
          ],
          [
            '`WHERE a = 100 OR b = 200`',
            'bitmap index scan on both, then **OR**',
            'slower: OR returns more rows than AND',
          ],
        ],
      },
      {
        type: 'heading',
        id: 'composite-index',
        level: 2,
        text: 'One Composite Index',
      },
      {
        type: 'code',
        language: 'sql',
        code: 'DROP INDEX test_a_idx, test_b_idx;\nCREATE INDEX ON test(a, b);',
      },
      {
        type: 'paragraph',
        text: 'It takes longer to create, and it is more efficient for queries that filter on both `a` and `b`.',
      },
      {
        type: 'image',
        src: '/images/blog/composite-index-left-to-right.svg',
        alt: 'A composite index on (a, b) helps queries on a, or a and b, but not queries on b alone',
        caption: 'A composite index is sorted by its first column, then its second.',
        width: 1200,
        height: 675,
      },
      {
        type: 'table',
        headers: ['Query', 'Plan', 'Why'],
        rows: [
          [
            '`WHERE a = 70`',
            'uses `test_a_b_idx`',
            '`a` is the **left-most** column, so its values can be scanned',
          ],
          ['`WHERE a = 70 LIMIT 10`', 'index scan', 'a bit faster than a bitmap scan'],
          [
            '`WHERE b = 70`',
            'sequential scan',
            'indexes are built **left to right**: you cannot scan on `b` alone',
          ],
          ['`WHERE a = 70 AND b = 80`', 'index scan on the composite index', 'very fast'],
          [
            '`WHERE a = 70 OR b = 80`',
            'sequential scan',
            'the composite index cannot serve `b` on its own',
          ],
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Left to right',
        text: 'A composite index on (a, b) serves `a`, or `a` and `b`. It cannot serve `b` alone. Be very careful with that.',
      },
      {
        type: 'paragraph',
        text: 'If your queries are always “value AND value”, a composite index is great. To fix the OR case, add an index on `b` as well:',
      },
      {
        type: 'code',
        language: 'sql',
        code: 'CREATE INDEX ON test(b);\nEXPLAIN ANALYZE SELECT c FROM test WHERE a = 70 OR b = 80;',
      },
      {
        type: 'paragraph',
        text: 'Now Postgres does a bitmap index scan on `test_b_idx` and on `test_a_b_idx`, ORs them, and rechecks.',
      },
      {
        type: 'paragraph',
        text: 'Next: how the planner makes these choices. Read [How database optimizers decide to use indexes](/posts/how-database-optimizers-decide-to-use-indexes).',
      },
    ],
  },
  {
    slug: 'how-database-optimizers-decide-to-use-indexes',
    title: 'How Database Optimizers Decide to Use Indexes',
    description:
      'Intersecting two indexes, using one and filtering, or scanning the whole table: how statistics drive the choice, and when to give hints.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2025-10-26',
    readingTime: '2 min',
    tags: ['Databases', 'Query Planner', 'Indexing', 'Performance'],
    cover: {
      src: '/images/blog/how-optimizers-choose-indexes-cover.svg',
      alt: 'Cover: A query plan tree',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'paragraph',
        text: 'Take a table with an index on `f1` and another on `f2`, and the query `WHERE f1 = 1 AND f2 = 4`. The optimizer has three options.',
      },
      {
        type: 'image',
        src: '/images/blog/optimizer-index-strategies.svg',
        alt: 'The planner can intersect two indexes, use one index and filter, or scan the whole table, depending on statistics',
        caption: 'Same query, three possible plans.',
        width: 1200,
        height: 675,
      },
      {
        type: 'heading',
        id: 'both-indexes',
        level: 2,
        text: '1. Use Both Indexes',
      },
      {
        type: 'paragraph',
        text: 'Search `f1_idx` for all row ids where `f1 = 1`, search `f2_idx` for `f2 = 4`, intersect them (for AND), then go to the heap for the actual rows. This is worth it when each index returns a moderate number of rows. If one returns very few, searching both is not worth it: one is enough, especially with AND. And if an index returns too many row ids, it is not worth searching at all.',
      },
      {
        type: 'heading',
        id: 'one-index',
        level: 2,
        text: '2. Use One Index, Then Filter',
      },
      {
        type: 'paragraph',
        text: 'Search only `f1_idx`, fetch those rows from the heap, then filter `f2 = 4`. Databases do this when they know `f2_idx` would return many rows while `f1_idx` returns very few: with AND, anything that does not match `f1` is out anyway. (A primary key in an AND condition is almost always picked this way.)',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Indexes are not cheap to search',
        text: 'B-trees and LSM-trees cost IO. Searching two indexes when one is enough is wasted work.',
      },
      {
        type: 'heading',
        id: 'table-scan',
        level: 2,
        text: '3. Scan the Table',
      },
      {
        type: 'paragraph',
        text: '“I did my math: `f1 = 1 AND f2 = 4` returns almost the whole table. I will not use either index, I will scan the table and filter, which is much cheaper.” Postgres may also scan with parallel workers. As a rule: few results, use the index; lots of results, a table scan may be better.',
      },
      {
        type: 'heading',
        id: 'statistics',
        level: 2,
        text: 'Statistics Decide',
      },
      {
        type: 'paragraph',
        text: 'How does the database know an index will return many rows or few? **Statistics**. The database keeps stats about each table; they are not 100% accurate but they are very valuable, and you can refresh them any time.',
      },
      {
        type: 'callout',
        variant: 'danger',
        title: 'Stale statistics',
        text: 'Create a fresh table, insert 3 rows, then 3 million, and query immediately. If the statistics were not updated, the planner still thinks the table has 3 rows and happily scans it fully. After big changes, run `VACUUM` to clean up, then `ANALYZE` to refresh the statistics.',
      },
      {
        type: 'heading',
        id: 'hints',
        level: 2,
        text: 'Database Hints',
      },
      {
        type: 'paragraph',
        text: 'If you really know what you are doing, many databases let you add **hints** to a query (often as a special comment) to force an index: “trust me, use `f1_idx`, your stats are not up to date with what I am about to do”. Postgres has no built-in hints; extensions like `pg_hint_plan` add them.',
      },
      {
        type: 'paragraph',
        text: 'Next: building indexes without blocking production. Read [CREATE INDEX CONCURRENTLY](/posts/create-index-concurrently).',
      },
    ],
  },
  {
    slug: 'create-index-concurrently',
    title: 'CREATE INDEX CONCURRENTLY: Avoid Blocking Production Writes',
    description:
      'Why a normal CREATE INDEX blocks writes on large tables, and what Postgres’s concurrent index build costs in exchange.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2025-12-11',
    readingTime: '2 min',
    tags: ['Databases', 'PostgreSQL', 'Indexing', 'Operations'],
    cover: {
      src: '/images/blog/create-index-concurrently-cover.svg',
      alt: 'Cover: A lock',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'paragraph',
        text: 'Creating an index on a large production table can take a long time, and a normal `CREATE INDEX` also **blocks writes** on the table while it runs: you can still read, but not write, because the indexed column is being used to build the index.',
      },
      {
        type: 'paragraph',
        text: 'Postgres has a better approach that allows reads **and** writes while the index is built:',
      },
      {
        type: 'code',
        language: 'sql',
        code: 'CREATE INDEX CONCURRENTLY ON grades(g);',
      },
      {
        type: 'table',
        headers: ['', '`CREATE INDEX`', '`CREATE INDEX CONCURRENTLY`'],
        rows: [
          ['Writes during the build', 'blocked', 'allowed'],
          [
            'Duration',
            'shorter',
            'much longer: several scans, and it waits for running write transactions to finish',
          ],
          ['Resources', 'normal', 'more CPU and memory'],
          ['Failure mode', 'all or nothing', 'can fail and leave an **invalid** index behind'],
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Invalid indexes',
        text: 'If the index is unique and duplicate values are inserted during the build, the build fails and the index is left in an invalid state. You have to drop it and create it again.',
      },
      {
        type: 'callout',
        variant: 'success',
        title: 'Usually worth it',
        text: 'When you create an index, you rarely care how long it takes. You care that live production reads and writes stay fast and unblocked.',
      },
      {
        type: 'paragraph',
        text: 'Next: answering “does it exist?” without asking the database. Read [Bloom filters](/posts/bloom-filters).',
      },
    ],
  },
  {
    slug: 'bloom-filters',
    title: 'Bloom Filters',
    description:
      'A tiny in-memory bit array that tells you when something definitely does not exist, so you can skip expensive database queries.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2025-12-31',
    readingTime: '2 min',
    tags: ['Databases', 'Data Structures', 'Performance', 'Cassandra'],
    cover: {
      src: '/images/blog/bloom-filters-cover.svg',
      alt: 'Cover: A bit array',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'paragraph',
        text: 'Imagine a sign-up form that checks whether a username is taken. Every check is a database query, and if the feature is popular, that is a lot of queries.',
      },
      {
        type: 'heading',
        id: 'the-redis-approach',
        level: 2,
        text: 'The Obvious Fix, and Its Cost',
      },
      {
        type: 'paragraph',
        text: 'Copy the usernames into Redis and check there first. That works, but if a name is not in Redis you still have to hit the database (the two can get out of sync), and you doubled your memory footprint by storing the data twice, just to solve this simple problem.',
      },
      {
        type: 'heading',
        id: 'the-bloom-filter',
        level: 2,
        text: 'The Bloom Filter',
      },
      {
        type: 'paragraph',
        text: 'Computer scientists came up with a very efficient alternative: a **Bloom filter**, a tiny in-memory structure. Here, a single 64-bit integer.',
      },
      {
        type: 'image',
        src: '/images/blog/bloom-filter-lookup.svg',
        alt: 'Bloom filter: an unset bit proves the name does not exist; a set bit means it might, so the database is queried',
        caption: 'An unset bit means "definitely not". A set bit means "maybe".',
        width: 1200,
        height: 675,
      },
      {
        type: 'steps',
        items: [
          {
            title: 'Hash the name into a bit',
            text: 'The server computes `hash("paul") % 64`, which always lands between 0 and 63. Collisions will happen, and that is fine.',
          },
          {
            title: 'Bit not set: definitely not there',
            text: '“Paul” maps to bit 3. If bit 3 is 0, Paul absolutely does not exist, and we never query the database.',
          },
          {
            title: 'Bit set: maybe there',
            text: '“Jack” maps to bit 63, which is set. Jack is **maybe** there, since another name could map to 63 too, so we take the hit and query the database.',
          },
        ],
      },
      {
        type: 'heading',
        id: 'writes',
        level: 2,
        text: 'Keeping the Filter Up to Date',
      },
      {
        type: 'paragraph',
        text: 'Start with an empty 64-bit set and an empty database. When we create the user **Jack**, the `POST` request reaches the server, it computes `hash("jack") % 64 = 63`, sets bit 63, then writes Jack to the database.',
      },
      {
        type: 'table',
        headers: ['Pros', 'Cons'],
        rows: [
          ['tiny memory footprint', 'false positives: “maybe” still needs a database query'],
          ['saves many unnecessary queries', 'you cannot remove items from a basic Bloom filter'],
          ['very fast checks', 'as it fills up, most bits are set and it helps less'],
        ],
        rowLabels: false,
      },
      {
        type: 'paragraph',
        text: 'It is not perfect, but it is a very efficient way to prevent unnecessary queries: use one any time you want to avoid an expensive “does this exist?” check. **Cassandra**, for example, keeps a Bloom filter per SSTable so it can skip files that cannot contain a key.',
      },
      {
        type: 'paragraph',
        text: 'Next: what to do when a table gets truly huge. Read [Working with a billion-row table](/posts/working-with-a-billion-row-table).',
      },
    ],
  },
  {
    slug: 'working-with-a-billion-row-table',
    title: 'Working with a Billion-Row Table',
    description:
      'Brute force, indexing, partitioning and sharding a huge table, and the better question: do you need a billion-row table at all?',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2026-01-01',
    readingTime: '2 min',
    tags: ['Databases', 'Scalability', 'Partitioning', 'Sharding'],
    cover: {
      src: '/images/blog/billion-row-table-cover.svg',
      alt: 'Cover: A narrowing funnel',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'image',
        src: '/images/blog/billion-row-funnel.svg',
        alt: 'Narrowing a search over a billion rows: brute force, then indexes, partitions and shards',
        caption: 'Each technique shrinks the part of the table you have to search.',
        width: 1200,
        height: 675,
      },
      {
        type: 'heading',
        id: 'brute-force',
        level: 2,
        text: 'Brute Force',
      },
      {
        type: 'paragraph',
        text: 'Without indexes, you can **brute force** your way through: split the table into segments and search them in parallel. This is how big data and Hadoop work: break the table into hundreds of pieces and throw a 100-machine cluster at it. That works, sometimes.',
      },
      {
        type: 'heading',
        id: 'indexing',
        level: 2,
        text: 'Indexing',
      },
      {
        type: 'paragraph',
        text: 'Can I process only a subset of the table? The best approach is an **index**: a structure on disk that narrows down what you have to search.',
      },
      {
        type: 'heading',
        id: 'partitioning',
        level: 2,
        text: 'Partitioning',
      },
      {
        type: 'paragraph',
        text: 'Can I reduce that set even more? **Horizontal partitioning** slices the huge table on disk: rows from this to that live here, the next range lives there. The whole thing is still indexed.',
      },
      {
        type: 'paragraph',
        text: 'To know which partition to search, you need a **partition key**. It is similar to an index, except an index covers the whole table while partitioning breaks the table into smaller pieces, each with its own index. The database usually handles all of this transparently for the client.',
      },
      {
        type: 'paragraph',
        text: 'If you hit the right partition and its index narrows things further, the search is fast. And this is still one database on one machine.',
      },
      {
        type: 'heading',
        id: 'sharding',
        level: 2,
        text: 'Sharding',
      },
      {
        type: 'paragraph',
        text: 'You can distribute even further across multiple hosts with **sharding**, on top of partitioning. For example, the first 100,000 customers live in one database and the next 100,000 in another, and the two do not talk to each other.',
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Sharding adds complexity',
        text: 'Transactions across two databases become a problem, and the client must know which shard to hit: customer 500, which shard? Then inside the shard there are partitions, and inside each partition, an index. You narrowed a billion rows to a few hundred thousand, but you paid for it. Try to avoid sharding.',
      },
      {
        type: 'heading',
        id: 'avoid-the-billion-rows',
        level: 2,
        text: 'Better: Avoid the Billion Rows',
      },
      {
        type: 'paragraph',
        text: 'Why do you have a billion-row table at all? Can you design it away?',
      },
      {
        type: 'paragraph',
        text: 'In a Twitter-like design, instead of a relational table saying “this user follows that user”, add a `followers_count` integer and a JSON or list field of followers to the profile. Reading followers is now a single fetch. The cost moves to writes (two columns to update per follow), but a message queue can apply those asynchronously. There is a small delay, but who cares, it is a follower count.',
      },
      {
        type: 'heading',
        id: 'decision-order',
        level: 2,
        text: 'In Order',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Can you avoid having a billion-row table?',
          'If not, can you index it, and which field?',
          'Can you partition it on the same disk?',
          'Do you really need to shard it across hosts (and what happens when a host dies)?',
          'Finally, run map-reduce: process it in parallel with an army of machines. On a transactional table this is pointless, though: the data changes under you while you search.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Next: why random keys are bad news for B-trees. Read [How UUIDs in B+tree indexes affect performance](/posts/uuids-in-btree-indexes).',
      },
    ],
  },
  {
    slug: 'uuids-in-btree-indexes',
    title: 'How UUIDs in B+Tree Indexes Affect Performance',
    description:
      'Why random UUIDv4 keys cause page splits and buffer-pool thrashing on inserts, and why ordered IDs like ULID or UUIDv7 avoid it.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2026-04-10',
    readingTime: '2 min',
    tags: ['Databases', 'Indexing', 'Performance', 'MySQL', 'PostgreSQL'],
    cover: {
      src: '/images/blog/uuids-in-btree-indexes-cover.svg',
      alt: 'Cover: A page split',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'paragraph',
        text: 'The effect is mostly on **writes**, and less on reads (reads can suffer too, depending on your workload).',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          '**UUIDv4** is completely random: consecutive values are nowhere near each other.',
          'Think of a UUID as a number, because that is how an index compares and stores it. Even strings are numbers: ASCII or UTF-8 bytes.',
          'Inserting random UUIDs has the same effect as inserting random integers: randomness hurts inserts that update an index.',
          '(Older **UUIDv1** is time-based, but it leaks the machine’s MAC address. Ordered alternatives today are **UUIDv7** and **ULID**.)',
        ],
      },
      {
        type: 'heading',
        id: 'leaf-pages',
        level: 2,
        text: 'Leaf Pages Must Stay Ordered',
      },
      {
        type: 'paragraph',
        text: 'What matters is the **leaf pages**, especially in index-organized tables (MySQL, Oracle), where the primary index is the table itself and the leaf pages hold the full rows.',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'Property number one of an index: it must be **ordered**. Inside every page, the keys are sorted, otherwise the index is useless.',
          'Each entry is a key plus a value: a pointer to the tuple (Postgres) or the full row inline (MySQL, Oracle).',
          'Each leaf page has a number, its offset on disk, and leaf pages are doubly linked to their neighbours.',
        ],
      },
      {
        type: 'image',
        src: '/images/blog/uuid-page-split.svg',
        alt: 'A random key lands in a full leaf page, forcing a page split that moves entries into a new page',
        caption: 'There is no room for 80 between 30 and 90, so the page has to split.',
        width: 1200,
        height: 675,
      },
      {
        type: 'heading',
        id: 'page-splits',
        level: 2,
        text: 'Page Splits',
      },
      {
        type: 'paragraph',
        text: 'If a page is full and you must squeeze **80** between **30** and **90**, the database performs a **page split**, the worst thing that can happen to an index: entries move to a new page, sibling links are updated, parent (internal) nodes, and maybe the root, are updated to rebalance the tree, and only then is the element inserted.',
      },
      {
        type: 'paragraph',
        text: 'That is a lot of shuffling, and each step can mean an IO. Our example has 7 elements; imagine a million rows. With **ordered** keys, inserts simply append to the last page: the database could not ask for a better workload.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Postgres without an index',
        text: 'A UUID column that is not indexed is fine in Postgres: the heap is not clustered, so new rows just go to the end.',
      },
      {
        type: 'heading',
        id: 'buffer-pool',
        level: 2,
        text: 'Thrashing the Buffer Pool',
      },
      {
        type: 'paragraph',
        text: 'To update a page, the database pulls it from disk into the **shared buffer pool**, a memory area shared by all database processes. It has limited space and evicts like an **LRU cache**: when it is full, the least recently used page is flushed.',
      },
      {
        type: 'paragraph',
        text: 'With random keys, the page you just evicted is exactly the one the next UUID needs, so the database keeps fetching and flushing: **thrashing** IO.',
      },
      {
        type: 'heading',
        id: 'shopify',
        level: 2,
        text: 'A Real Example: Shopify',
      },
      {
        type: 'paragraph',
        text: 'Shopify labels every purchase request with a unique key to make it **idempotent** (if the same request is submitted twice, it is caught). Those checks happen within about a minute of each other. With ordered keys, all that activity stays on the tail of the index; with random UUIDv4 keys, it scatters across the index and causes unnecessary fetches and IO. Shopify moved from UUIDv4 to **ULID**.',
      },
      {
        type: 'paragraph',
        text: 'Next: how databases protect a value while you read or write it. Read [Shared vs exclusive locks](/posts/shared-vs-exclusive-locks).',
      },
    ],
  },
  {
    slug: 'shared-vs-exclusive-locks',
    title: 'Shared vs Exclusive Locks',
    description:
      'What shared and exclusive locks guarantee, why they exclude each other, and how they keep a banking workflow consistent.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2026-04-14',
    readingTime: '2 min',
    tags: ['Databases', 'Concurrency', 'Locking', 'Transactions'],
    cover: {
      src: '/images/blog/shared-vs-exclusive-locks-cover.svg',
      alt: 'Cover: A lock',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'table',
        headers: ['', 'Exclusive lock (X)', 'Shared lock (S)'],
        rows: [
          [
            'Purpose',
            '“I am changing this value: nobody else may read or update it”',
            '“I am reading this value: nobody may change it”',
          ],
          ['Holders', 'only one connection', 'many connections at once'],
          ['Blocks', 'other X and S locks', 'X locks'],
        ],
      },
      {
        type: 'paragraph',
        text: 'An **exclusive lock** gives you exclusive privileges on a value: anyone else trying to read or update it gets an error (or waits), so nobody sneaks in while you change it. A **shared lock** is the opposite: you are reading, say a big balance report, and you want the value to stay the same for your whole transaction.',
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'They exclude each other',
        text: 'You cannot obtain an exclusive lock while any shared lock is held on the value, and vice versa.',
      },
      {
        type: 'heading',
        id: 'banking-example',
        level: 2,
        text: 'A Banking Example',
      },
      {
        type: 'image',
        src: '/images/blog/shared-exclusive-locks-timeline.svg',
        alt: 'Alice and Bob hold shared locks while reading; Charly cannot take an exclusive lock on Bob until Bob releases his',
        caption: 'Charly can only write to Bob’s account once Bob’s read finishes.',
        width: 1200,
        height: 675,
      },
      {
        type: 'steps',
        items: [
          {
            title: 'Alice deposits $200',
            text: 'An update needs an **exclusive lock**. Nobody holds a shared lock, so it succeeds: nobody should read her balance while it is changing and make decisions based on it.',
          },
          {
            title: 'Alice runs a long balance report',
            text: 'Reads take a **shared lock**: nobody can take an exclusive lock on her account until she is done.',
          },
          {
            title: 'Bob runs a report on his account',
            text: 'He also obtains a shared lock, successfully.',
          },
          {
            title: 'Charly tries to transfer $300 to Bob',
            text: 'He needs an exclusive lock on Bob’s account, but Bob holds a shared lock, so Charly’s transaction fails. That is a good thing: editing while others are reading is dangerous, especially in banking.',
          },
          {
            title: 'Bob finishes and releases his shared lock',
            text: 'Charly tries again, obtains the exclusive lock, and transfers the $300.',
          },
        ],
      },
      {
        type: 'paragraph',
        text: 'Shared and exclusive locks exist to keep systems consistent, especially in banking and configuration systems.',
      },
      {
        type: 'paragraph',
        text: 'Next: what happens when two transactions wait for each other. Read [Deadlocks](/posts/deadlocks).',
      },
    ],
  },
  {
    slug: 'deadlocks',
    title: 'Deadlocks',
    description:
      'How two transactions end up waiting on each other forever, and how databases detect the cycle and roll one of them back.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2026-04-16',
    readingTime: '2 min',
    tags: ['Databases', 'Concurrency', 'Locking', 'PostgreSQL'],
    cover: {
      src: '/images/blog/deadlocks-cover.svg',
      alt: 'Cover: Two transactions waiting on each other',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'paragraph',
        text: 'A **deadlock** happens when two processes or clients fight over one or more resources, each waiting for the other to release a lock. Neither can continue, so they would wait forever.',
      },
      {
        type: 'paragraph',
        text: 'It is a very famous problem in computer science, and of course it happens in databases. Most databases detect deadlocks and fail one of the transactions.',
      },
      {
        type: 'image',
        src: '/images/blog/deadlock-cycle.svg',
        alt: 'Deadlock: T1 holds row 20 and waits for row 21 while T2 holds row 21 and waits for row 20',
        caption: 'Each transaction holds the row the other one needs.',
        width: 1200,
        height: 675,
      },
      {
        type: 'heading',
        id: 'example',
        level: 2,
        text: 'An Example',
      },
      {
        type: 'steps',
        items: [
          {
            title: 'T1 inserts id 20 (not committed yet)',
            text: 'It now holds an exclusive lock on that value: nobody else can change it or insert it again until T1 commits or rolls back.',
          },
          {
            title: 'T2 inserts id 21 (not committed yet)',
            text: 'T2 now holds the lock on 21.',
          },
          {
            title: 'T2 tries to insert id 20',
            text: 'It blocks: T1 might still commit or roll back, and T2 has to wait to find out.',
          },
          {
            title: 'T1 tries to insert id 21',
            text: 'Now T1 waits for T2 while T2 waits for T1: a cycle, nobody can ever release.',
          },
          {
            title: 'The database detects the deadlock',
            text: 'The transaction that entered the deadlock last (here T1) is rolled back. T2 got there first, so it wins and continues.',
          },
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Handled for you, mostly',
        text: 'Most databases handle deadlocks smartly and roll back the transaction that closed the cycle. Your application should still catch that error and retry.',
      },
      {
        type: 'paragraph',
        text: 'Next: a disciplined way to take and release locks. Read [Two-phase locking](/posts/two-phase-locking).',
      },
    ],
  },
  {
    slug: 'two-phase-locking',
    title: 'Two-Phase Locking',
    description:
      'Acquire locks in one phase and release them in another: how SELECT … FOR UPDATE prevents double booking a seat.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2026-04-26',
    readingTime: '2 min',
    tags: ['Databases', 'Concurrency', 'Locking', 'PostgreSQL'],
    cover: {
      src: '/images/blog/two-phase-locking-cover.svg',
      alt: 'Cover: A lock',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'paragraph',
        text: '**Two-phase locking** (2PL) means acquiring and releasing locks in two phases: first you **acquire**, then you **release**, and once you start releasing you cannot acquire anymore.',
      },
      {
        type: 'image',
        src: '/images/blog/two-phase-locking-phases.svg',
        alt: 'Two-phase locking: locks are only acquired in the first phase and only released in the second',
        caption: 'Locks only go up in the first phase and only go down in the second.',
        width: 1200,
        height: 675,
      },
      {
        type: 'heading',
        id: 'double-booking',
        level: 2,
        text: 'The Double Booking Problem',
      },
      {
        type: 'paragraph',
        text: 'Two users try to book the same seat at the exact same millisecond. Without two-phase locking (or another solution), both transactions check that the seat is free, both commit, and the last one wins. Two people paid for one seat, which is extremely undesirable. What we want: the first one to pay gets the seat, and the second is rejected immediately.',
      },
      {
        type: 'heading',
        id: 'select-for-update',
        level: 2,
        text: 'Locking the Row',
      },
      {
        type: 'paragraph',
        text: 'Here, two-phase locking means taking an **exclusive lock** on the row you are about to update:',
      },
      {
        type: 'code',
        language: 'sql',
        code: '-- takes an exclusive row-level lock\nSELECT * FROM seats WHERE id = 14 FOR UPDATE;',
      },
      {
        type: 'image',
        src: '/images/blog/double-booking-for-update.svg',
        alt: 'With SELECT FOR UPDATE, the second transaction waits for the first to commit and then sees the seat is taken',
        caption: 'The second transaction waits, then sees that the seat is already booked.',
        width: 1200,
        height: 675,
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'Anyone else who tries to lock the same row (with or without `FOR UPDATE` in their own update) is stuck until the first transaction ends, because they need the exclusive lock it holds.',
          'In Postgres, the second transaction simply **waits**.',
          'When the first transaction commits or rolls back, it enters the second phase, **release**, and it is safe for others to read the row.',
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Waiting forever',
        text: "By default, Postgres waits indefinitely for a row lock, which can be a bad user experience. You can bound it with `SET lock_timeout = '2s'`, or fail immediately with `FOR UPDATE NOWAIT` (or skip locked rows with `SKIP LOCKED`). Oracle lets you specify a timeout too. Not every database supports `SELECT … FOR UPDATE`.",
      },
      {
        type: 'paragraph',
        text: 'Next: solving double booking without an explicit lock. Read [Double booking without explicit locks](/posts/double-booking-without-explicit-locks).',
      },
    ],
  },
  {
    slug: 'double-booking-without-explicit-locks',
    title: 'Double Booking Without Explicit Locks',
    description:
      'Solving double booking with a single conditional UPDATE, why it works in Postgres, and why it depends on the database’s implementation.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2026-10-13',
    readingTime: '2 min',
    tags: ['Databases', 'Concurrency', 'PostgreSQL', 'Transactions'],
    cover: {
      src: '/images/blog/double-booking-cover.svg',
      alt: 'Cover: Two concurrent transactions',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'paragraph',
        text: 'There are many workarounds for the double booking problem, and most of them are fine. A popular one skips the `SELECT … FOR UPDATE` entirely: just update, and check whether the update actually changed a row.',
      },
      {
        type: 'code',
        language: 'sql',
        code: "UPDATE seats SET isbooked = 1, u = 'hussein'\nWHERE id = 1 AND isbooked = 0;\n-- seat 1 is now implicitly locked by this transaction",
      },
      {
        type: 'paragraph',
        text: 'If the update reports **0 rows**, someone else booked the seat first.',
      },
      {
        type: 'heading',
        id: 'why-it-works',
        level: 2,
        text: 'Why It Works in Postgres',
      },
      {
        type: 'steps',
        items: [
          {
            title: 'Both transactions run the UPDATE',
            text: 'The first one locks the row implicitly. The second one blocks on that lock.',
          },
          {
            title: 'The first transaction commits',
            text: 'The seat is now booked.',
          },
          {
            title: 'The second transaction re-evaluates the row',
            text: 'Under read committed, it re-reads the latest committed version, sees `isbooked = 1`, so its `WHERE` no longer matches and it updates 0 rows.',
          },
        ],
      },
      {
        type: 'paragraph',
        text: 'Postgres stores lock information in the row itself, as another field. When the second transaction goes to the heap to read `isbooked`, it sees the lock information and jumps to another structure to check whether the row is locked: that jump is what makes it block. When the lock is released, Postgres refreshes the row from the heap: “I was blocked, I cannot just resume, I have to re-check the actual values”.',
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'You are at the mercy of the implementation',
        text: 'This is not guaranteed on every database: MySQL and SQL Server do it differently. Even in Postgres, would it behave the same if `id` and `isbooked` were covered by a combined index and the heap was never visited? Maybe, maybe not.',
      },
      {
        type: 'paragraph',
        text: 'Once you really understand what is going on inside the database, you start asking the right questions. But nothing is perfect: it is all built by humans, and humans are imperfect by nature.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Explicit vs implicit',
        text: 'With an explicit lock (`SELECT … FOR UPDATE`) you are on firmer ground: the database does not do implicit things behind the scenes that you may not understand.',
      },
      {
        type: 'paragraph',
        text: 'Next: a very common query that gets slower page after page. Read [SQL pagination with OFFSET is very slow](/posts/sql-pagination-with-offset-is-slow).',
      },
    ],
  },
  {
    slug: 'sql-pagination-with-offset-is-slow',
    title: 'SQL Pagination with OFFSET Is Very Slow',
    description:
      'Why OFFSET reads and throws away every skipped row, how it can return duplicates, and how keyset pagination fixes both.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2026-10-24',
    readingTime: '2 min',
    tags: ['Databases', 'SQL', 'PostgreSQL', 'Performance'],
    cover: {
      src: '/images/blog/offset-pagination-cover.svg',
      alt: 'Cover: A table grid',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'paragraph',
        text: 'Your web app has a paginated API. A user requests page 10 of news articles.',
      },
      {
        type: 'steps',
        items: [
          {
            title: 'The API receives `GET` page 10',
            text: 'It builds a SQL query and sends it to the database, ideally over a pool of already-open TCP connections, so you avoid the cold start of connecting.',
          },
          {
            title: 'Page 10 becomes `OFFSET 100`',
            text: 'Assuming 10 records per page.',
            code: 'SELECT title FROM news ORDER BY id DESC OFFSET 100 LIMIT 10;',
          },
          {
            title: 'The database runs it',
            text: 'And this is where it hurts.',
          },
        ],
      },
      {
        type: 'image',
        src: '/images/blog/offset-vs-keyset-pagination.svg',
        alt: 'OFFSET reads and discards every skipped row; keyset pagination jumps to the last seen id with the index',
        caption:
          'OFFSET reads every row it skips. Keyset pagination jumps straight to where the last page ended.',
        width: 1200,
        height: 675,
      },
      {
        type: 'heading',
        id: 'offset-problems',
        level: 2,
        text: 'What OFFSET Really Does',
      },
      {
        type: 'paragraph',
        text: 'By design, `OFFSET` means **fetch and drop** the first N rows. Here it fetches 110 rows, drops 100 and returns 10. As the offset grows, the database does more and more work, which makes deep pages extremely expensive.',
      },
      {
        type: 'code',
        language: 'sql',
        code: 'EXPLAIN ANALYZE SELECT title FROM news ORDER BY id OFFSET 100000 LIMIT 10;',
      },
      {
        type: 'paragraph',
        text: 'The database works with 100,010 rows when we need 10, and it does not know how to do better. On some databases a scan that large can even escalate to coarser locks (Postgres does not do lock escalation).',
      },
      {
        type: 'callout',
        variant: 'danger',
        title: 'Duplicates too',
        text: 'The user requests page 11 (`OFFSET 110`), but meanwhile someone inserted a new row. Everything shifts by one, so a row the user already saw on page 10 shows up again on page 11.',
      },
      {
        type: 'heading',
        id: 'keyset-pagination',
        level: 2,
        text: 'Keyset Pagination',
      },
      {
        type: 'paragraph',
        text: 'The trick (not rocket science): instead of an offset, use the `id` itself, which is indexed, as the page marker. Remember the last id the user saw and ask for what comes after it:',
      },
      {
        type: 'code',
        language: 'sql',
        code: 'SELECT title, id FROM news\nWHERE id < 10099993\nORDER BY id DESC\nLIMIT 10;',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          '“Do not bother returning anything after this id.” Go forward or backward by flipping the comparison and the order.',
          'A plain `LIMIT 10` is the best thing you can do: it tells the database you only want the first 10 rows it can pull (`FETCH FIRST 10 ROWS ONLY` means the same). Using it with an offset is what kills performance.',
          'The database works with a few dozen index entries instead of 100,010 rows, then goes to the heap for `title` and returns 10. Much less IO, much less CPU, and new inserts no longer shift your pages.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Next: why opening a database connection per request is a bad idea. Read [Database connection pooling](/posts/database-connection-pooling).',
      },
    ],
  },
  {
    slug: 'database-connection-pooling',
    title: 'Database Connection Pooling',
    description:
      'Why opening and closing a database connection per request is slow, and how a pool of reusable connections (and its settings) fixes it.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2026-11-09',
    readingTime: '2 min',
    tags: ['Databases', 'Node.js', 'PostgreSQL', 'Performance'],
    cover: {
      src: '/images/blog/connection-pooling-cover.svg',
      alt: 'Cover: Requests sharing a connection pool',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'paragraph',
        text: '**Connection pooling** is a pattern: create a pool of available connections (usually TCP) and let many clients share it. It is very useful when establishing, tearing down and securing connections is expensive, which is the case for databases, and when the server allows only a limited number of connections but you have many clients.',
      },
      {
        type: 'heading',
        id: 'without-a-pool',
        level: 2,
        text: 'The Old, Bad Way',
      },
      {
        type: 'paragraph',
        text: 'A `GET` request arrives, the backend opens a database connection, runs the query and closes the connection. Every request pays the full cost of connecting: this stateless approach is slow.',
      },
      {
        type: 'heading',
        id: 'with-a-pool',
        level: 2,
        text: 'With a Pool',
      },
      {
        type: 'paragraph',
        text: 'Create the pool **once**, when the server starts (never per request), then borrow any free connection from it to run each query.',
      },
      {
        type: 'image',
        src: '/images/blog/connection-pool.svg',
        alt: 'Requests borrow already-open connections from a pool instead of opening and closing one per request',
        caption: 'Connections are opened once and reused by every request.',
        width: 1200,
        height: 675,
      },
      {
        type: 'code',
        language: 'typescript',
        code: "import { Pool } from 'pg';\n\n// created once, at server startup\nconst pool = new Pool({\n  max: 20,                       // maximum connections in the pool\n  connectionTimeoutMillis: 0,    // how long to wait for a free one (0 = forever)\n  idleTimeoutMillis: 0,          // when to close an unused one (0 = never)\n});\n\napp.get('/news', async (req, res) => {\n  const { rows } = await pool.query('SELECT title FROM news LIMIT 10');\n  res.json(rows);\n});",
      },
      {
        type: 'table',
        headers: ['Setting', 'What it controls'],
        rows: [
          [
            '`max`',
            'how many connections the pool may create. Size it for your database’s health: it is the ceiling, not something the user controls.',
          ],
          [
            '`connectionTimeoutMillis`',
            'if every connection is busy, the client waits for a free one. The default `0` means wait forever.',
          ],
          [
            '`idleTimeoutMillis`',
            'when to close a connection nobody is using (it holds memory). `0` means never.',
          ],
        ],
      },
      {
        type: 'callout',
        variant: 'success',
        title: 'Always the better approach',
        text: 'The connections already exist, so a request just picks one: no overhead of opening and closing a connection every time.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'And Node.js?',
        text: 'Even though Node.js is single-threaded, its I/O is non-blocking, so one process manages all these pooled connections without blocking.',
      },
      {
        type: 'paragraph',
        text: 'That wraps up the series. Start again from the beginning with [Database transactions and ACID](/posts/database-transactions-and-acid).',
      },
    ],
  },
];
