import { BlogPost } from '../models/Blog';
import { DATABASE_POSTS } from './database-posts';

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'scaling-servers-and-databases',
    title: 'Scaling Servers and Databases',
    description:
      'A practical introduction to horizontal scaling, cloud infrastructure, availability zones, and database high availability strategies such as cold standby, warm standby, hot standby, and multi-primary replication.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2026-02-21',
    readingTime: '12 min',
    tags: ['System Design', 'Scalability', 'Databases', 'Cloud', 'High Availability'],
    cover: {
      src: '/images/blog/scaling-servers-and-databases-cover.svg',
      alt: 'Diagram representing servers, databases, replication, and cloud infrastructure',
      caption: 'Understanding where servers run and how databases stay available',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'heading',
        id: 'introduction',
        level: 2,
        text: 'Introduction',
      },
      {
        type: 'paragraph',
        text: 'When we talk about horizontally scaled systems, it is easy to imagine adding more and more servers behind a load balancer. On paper, that looks simple. But in reality, those servers physically exist somewhere. They need power, networking, cooling, monitoring, maintenance, and physical security.',
      },
      {
        type: 'paragraph',
        text: 'That leads to an important question in system design: where are these servers actually running? The answer depends on whether the infrastructure is managed inside company data centers, by a cloud provider, or through higher-level **serverless** services.',
      },
      {
        type: 'heading',
        id: 'where-servers-live',
        level: 2,
        text: 'Where Do Servers Actually Live?',
      },
      {
        type: 'paragraph',
        text: 'A server is not just a box in an architecture diagram. It is a physical machine, or a virtual machine running on top of a physical machine, located in a **data center** somewhere in the world.',
      },
      {
        type: 'paragraph',
        text: 'Large companies may operate their own data centers. Companies like Amazon, Google, Microsoft, and Meta run massive facilities that host internal systems and cloud services. In this model, provisioning servers usually requires coordination with infrastructure or operations teams.',
      },
      {
        type: 'paragraph',
        text: 'This can be harder than it sounds. Data centers have finite capacity: limited rack space, limited power, limited cooling, limited networking, and limited budget. Sometimes, getting enough servers for a system is already a major operational challenge.',
      },
      {
        type: 'heading',
        id: 'cloud-infrastructure',
        level: 2,
        text: 'Cloud Infrastructure',
      },
      {
        type: 'paragraph',
        text: 'Instead of owning physical servers, many companies rent compute capacity from cloud providers. With services like AWS EC2, you can provision virtual machines on demand and pay for them based on usage.',
      },
      {
        type: 'paragraph',
        text: 'This makes capacity planning easier for many teams. The cloud provider manages the physical machines, networking, power, cooling, and hardware maintenance. You still operate your application, but you no longer need to directly manage the data center.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Important',
        text: 'Cloud servers can still fail. A virtual machine can crash, a disk can fail, a network path can break, or an entire availability zone can have problems. Cloud reduces infrastructure burden, but it does not remove the need for resilient architecture.',
      },
      {
        type: 'heading',
        id: 'regions-and-availability-zones',
        level: 2,
        text: 'Regions and Availability Zones',
      },
      {
        type: 'paragraph',
        text: 'Cloud providers organize infrastructure using **regions** and **availability zones**. A region is a geographic area, such as Europe, North America, or Asia. An availability zone is usually one or more isolated data centers inside that region.',
      },
      {
        type: 'paragraph',
        text: 'Deploying across multiple availability zones improves resilience. If one data center has an issue, your application can continue running from another zone, assuming the architecture is designed correctly.',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'A region represents a geographic location.',
          'An availability zone represents an isolated data center or group of data centers inside a region.',
          'Deploying across zones helps reduce the impact of data center failures.',
          'High availability requires designing the application to tolerate failures, not only placing servers in different zones.',
        ],
      },
      {
        type: 'heading',
        id: 'serverless-services',
        level: 2,
        text: 'Serverless Services',
      },
      {
        type: 'paragraph',
        text: 'Some cloud services hide the server layer almost completely. These are often called serverless services. Examples include AWS Lambda, Kinesis, Athena, managed queues, and many managed data services.',
      },
      {
        type: 'paragraph',
        text: 'Serverless does not mean there are no servers. It means you do not provision or manage those servers directly. The provider handles the infrastructure, and you are billed based on usage such as requests, execution time, events, or processed data.',
      },
      {
        type: 'paragraph',
        text: 'This abstraction can be very useful, especially when you want to focus on business logic instead of infrastructure management. However, it also comes with trade-offs such as less control, provider-specific behavior, cold starts, and potential vendor lock-in.',
      },
      {
        type: 'heading',
        id: 'database-as-single-point-of-failure',
        level: 2,
        text: 'The Database as a Single Point of Failure',
      },
      {
        type: 'paragraph',
        text: 'Even if your application servers are horizontally scaled, your database can still become a **single point of failure**. If all application instances depend on one database host, then the entire system depends on that database being available.',
      },
      {
        type: 'paragraph',
        text: 'To improve reliability, databases can also be replicated, backed up, and deployed using different high availability strategies. The right strategy depends on how much downtime and data loss the system can tolerate.',
      },
      {
        type: 'list',
        ordered: false,
        items: ['Cold standby', 'Warm standby', 'Hot standby', 'Multi-primary replication'],
      },
      {
        type: 'heading',
        id: 'cold-standby',
        level: 2,
        text: 'Cold Standby',
      },
      {
        type: 'paragraph',
        text: '**Cold standby** is one of the simplest disaster recovery strategies. The idea is to periodically back up the primary database and store that backup somewhere safe, such as object storage, another server, or backup infrastructure.',
      },
      {
        type: 'paragraph',
        text: 'If the primary database fails, a replacement database host is provisioned or activated, the latest backup is restored, and application traffic is redirected to the new database.',
      },
      {
        type: 'image',
        src: '/images/blog/cold-standby-database.svg',
        alt: 'Cold standby database architecture with primary database, backup storage, and standby server',
        caption: 'Cold standby relies on periodic backups and manual or semi-automated restore.',
        width: 1200,
        height: 675,
      },
      {
        type: 'paragraph',
        text: 'The main advantage of cold standby is cost. It is simple and cheap compared to more advanced high availability setups. The downside is that recovery can take a long time, especially if the database is large.',
      },
      {
        type: 'paragraph',
        text: 'Cold standby also risks data loss. If the last backup was created several hours before the failure, all writes after that backup may be lost.',
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Trade-off',
        text: 'Cold standby is better than having no backup, but it usually means higher downtime and higher data loss. It can be acceptable for internal tools, but it is rarely enough for critical customer-facing systems.',
      },
      {
        type: 'heading',
        id: 'warm-standby',
        level: 2,
        text: 'Warm Standby',
      },
      {
        type: 'paragraph',
        text: '**Warm standby** improves the recovery process by keeping a second database server running and continuously receiving replicated data from the primary database.',
      },
      {
        type: 'paragraph',
        text: 'Instead of waiting for a backup restore after failure, the standby database already has a recent copy of the data. If the primary database goes down, traffic can be redirected to the standby.',
      },
      {
        type: 'image',
        src: '/images/blog/warm-standby-database.svg',
        alt: 'Warm standby database architecture with replication from primary database to standby database',
        caption: 'Warm standby keeps a replicated database ready for failover.',
        width: 1200,
        height: 675,
      },
      {
        type: 'paragraph',
        text: 'Most modern databases provide built-in replication features. Once configured, changes written to the primary database are copied to the standby database automatically.',
      },
      {
        type: 'paragraph',
        text: 'There may still be a small replication delay, which means a tiny amount of data could be lost during a failure. However, compared to cold standby, warm standby provides much faster recovery and significantly reduces the risk of data loss.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Good baseline',
        text: 'Warm standby is often a good first step for production systems that need better availability without introducing too much operational complexity.',
      },
      {
        type: 'heading',
        id: 'hot-standby',
        level: 2,
        text: 'Hot Standby',
      },
      {
        type: 'paragraph',
        text: '**Hot standby** goes one step further. The standby database is continuously replicated and can also actively serve read traffic.',
      },
      {
        type: 'paragraph',
        text: 'In this setup, writes usually go to the primary database, while reads can be distributed between the primary and the standby. If the primary fails, the standby can be promoted and start handling writes as well.',
      },
      {
        type: 'image',
        src: '/images/blog/hot-standby-database.svg',
        alt: 'Hot standby database architecture with reads served by both primary and standby database',
        caption: 'Hot standby can serve read traffic and quickly take over during failure.',
        width: 1200,
        height: 675,
      },
      {
        type: 'paragraph',
        text: 'This approach improves availability and can also improve read scalability. Since the standby is actively used, it is more likely that problems with the standby will be detected before a real failover is needed.',
      },
      {
        type: 'paragraph',
        text: 'The main challenge is replication lag. If a user writes data to the primary and immediately reads from a replica that has not caught up yet, they may see stale data.',
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Consistency concern',
        text: 'Hot standby can improve read scalability, but not every read should go to a replica. Some reads require strong consistency and should still be served by the primary database.',
      },
      {
        type: 'heading',
        id: 'multi-primary',
        level: 2,
        text: 'Multi-Primary Replication',
      },
      {
        type: 'paragraph',
        text: '**Multi-primary replication** gets closer to true horizontal database scaling. In this model, multiple database nodes can accept reads and writes at the same time.',
      },
      {
        type: 'paragraph',
        text: 'Instead of relying on one primary database and one standby, the application can write to more than one database node. If one node fails, traffic can continue through another node.',
      },
      {
        type: 'image',
        src: '/images/blog/multi-primary-database.svg',
        alt: 'Multi-primary database architecture with two active database nodes accepting reads and writes',
        caption:
          'Multi-primary systems allow multiple nodes to accept writes, but introduce conflict resolution challenges.',
        width: 1200,
        height: 675,
      },
      {
        type: 'paragraph',
        text: 'This architecture can be useful for global systems, multi-region platforms, and applications that require very high write availability.',
      },
      {
        type: 'paragraph',
        text: 'However, multi-primary replication is much more complex. The main challenge is conflict resolution. If two database nodes accept conflicting updates at the same time, the system must decide which value wins or how the conflict should be merged.',
      },
      {
        type: 'callout',
        variant: 'danger',
        title: 'Complexity warning',
        text: 'Multi-primary replication solves some availability problems, but introduces distributed systems problems. It should only be used when the business requirements justify the complexity.',
      },
      {
        type: 'heading',
        id: 'comparison',
        level: 2,
        text: 'Comparing the Approaches',
      },
      {
        type: 'paragraph',
        text: 'Each database availability strategy has different trade-offs. There is no universally best option. The right choice depends on cost, complexity, recovery time, and acceptable data loss.',
      },
      {
        type: 'table',
        headers: ['Strategy', 'Recovery', 'Data loss', 'Trade-off'],
        rows: [
          [
            'Cold standby',
            'slow: restore from backup first',
            'can be significant',
            'cheap and simple',
          ],
          [
            'Warm standby',
            'faster: the standby is already running',
            'low (replication lag)',
            'moderate complexity',
          ],
          [
            'Hot standby',
            'fast, and the standby can serve reads',
            'low',
            'consistency concerns for replica reads',
          ],
          [
            'Multi-primary',
            'high write availability',
            'low',
            'conflict resolution and operational maturity',
          ],
        ],
      },
      {
        type: 'heading',
        id: 'rto-and-rpo',
        level: 2,
        text: 'RTO and RPO',
      },
      {
        type: 'paragraph',
        text: 'Two important concepts in availability planning are RTO and RPO.',
      },
      {
        type: 'table',
        headers: ['Metric', 'Question it answers', 'Relaxed target', 'Strict target'],
        rows: [
          [
            '**RTO**, Recovery Time Objective',
            'How long can the system be down?',
            'hours: simpler recovery strategies are fine',
            'seconds: needs automated failover and stronger redundancy',
          ],
          [
            '**RPO**, Recovery Point Objective',
            'How much data can we afford to lose?',
            'daily backups: worst case close to one day of data',
            'real-time replication: close to zero',
          ],
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Design principle',
        text: 'Availability architecture should be driven by RTO and RPO requirements, not by choosing the most advanced technology by default.',
      },
      {
        type: 'heading',
        id: 'practical-guidance',
        level: 2,
        text: 'Practical Guidance',
      },
      {
        type: 'paragraph',
        text: 'For most systems, the evolution is gradual. Start with reliable backups. Then add warm standby for production workloads. Use hot standby when read scalability or faster failover becomes important. Consider multi-primary only when the application truly needs active-active writes.',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Always have tested backups.',
          'Use warm standby as a practical baseline for many production systems.',
          'Use hot standby when read scaling and fast failover are important.',
          'Use multi-primary only when the business requirement justifies the added complexity.',
        ],
      },
      {
        type: 'heading',
        id: 'conclusion',
        level: 2,
        text: 'Conclusion',
      },
      {
        type: 'paragraph',
        text: 'Horizontal scaling is not just about adding more boxes to a diagram. Servers need to run somewhere, and that infrastructure has real physical and operational constraints.',
      },
      {
        type: 'paragraph',
        text: 'Cloud providers make provisioning easier, but they do not remove the need to design for failure. Servers can still go down, networks can still fail, and databases can still become bottlenecks or single points of failure.',
      },
      {
        type: 'paragraph',
        text: 'Cold standby, warm standby, hot standby, and multi-primary replication are different ways to improve database availability. Each option comes with trade-offs in cost, complexity, downtime, and data loss.',
      },
      {
        type: 'quote',
        text: 'Good system design is not about choosing the most advanced architecture. It is about choosing the architecture that matches the reliability requirements of the system.',
      },
    ],
  },
  {
    slug: 'database-sharding-nosql-and-denormalization',
    title: 'Database Sharding, NoSQL, and Denormalization',
    description:
      'A practical introduction to database sharding, MongoDB replica sets, Cassandra rings, eventual consistency, hotspots, re-sharding, and the trade-offs between normalized and denormalized data models.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2026-02-22',
    readingTime: '14 min',
    tags: ['System Design', 'Databases', 'NoSQL', 'Sharding', 'Scalability'],
    cover: {
      src: '/images/blog/database-sharding-nosql-denormalization.svg',
      alt: 'Diagram representing database shards, routers, replicas, and distributed database nodes',
      caption: 'How modern databases use sharding and replication to scale horizontally',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'heading',
        id: 'introduction',
        level: 2,
        text: 'Introduction',
      },
      {
        type: 'paragraph',
        text: 'Modern scalable databases are designed around two major goals: handling large amounts of data and staying available when machines fail. To achieve that, they usually combine sharding, replication, routing, and carefully chosen consistency trade-offs.',
      },
      {
        type: 'paragraph',
        text: 'At a high level, a scalable database often has a router at the top, multiple shards underneath, and backup nodes for each shard. The router decides where a request should go, while the shards store different partitions of the data.',
      },
      {
        type: 'heading',
        id: 'what-is-sharding',
        level: 2,
        text: 'What Is Sharding?',
      },
      {
        type: 'paragraph',
        text: 'A **shard** is a horizontal partition of a database. Instead of storing all data on one large database host, the data is split across multiple machines. Each machine owns a subset of the total dataset.',
      },
      {
        type: 'paragraph',
        text: 'For example, one shard might store users with IDs from 0 to 1000, another shard might store users from 1001 to 5000, and another shard might store the rest. Another common approach is to use a hash function to decide which shard owns a given key.',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'Sharding splits data horizontally across multiple machines.',
          'Each shard stores only part of the total dataset.',
          'A router decides which shard should handle each request.',
          'Each shard can also have replicas or standby nodes for high availability.',
        ],
      },
      {
        type: 'image',
        src: '/images/blog/database-sharding-router.svg',
        alt: 'Database router distributing requests across multiple shards with replicas',
        caption: 'A high-level sharded database architecture with routing and replication.',
        width: 1200,
        height: 675,
      },
      {
        type: 'heading',
        id: 'routing-requests-to-shards',
        level: 2,
        text: 'Routing Requests to Shards',
      },
      {
        type: 'paragraph',
        text: 'In a sharded database, clients usually do not talk directly to every database node. Instead, a **routing layer** receives the request and decides where it should go.',
      },
      {
        type: 'paragraph',
        text: 'The router might look at a key such as `userId`, `accountId`, `tenantId`, or `orderId`. Based on that key, it determines which shard owns the data and forwards the request to the right database node.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Key idea',
        text: 'Sharding works best when most requests can be routed to a single shard using a simple key. This is why **key-value** access patterns are so important in scalable database design.',
      },
      {
        type: 'heading',
        id: 'replication-inside-each-shard',
        level: 2,
        text: 'Replication Inside Each Shard',
      },
      {
        type: 'paragraph',
        text: 'Sharding improves scalability, but each shard can still fail. To improve availability, each shard usually has one or more **replica nodes** associated with it.',
      },
      {
        type: 'paragraph',
        text: 'A shard may have a primary database node that handles writes and one or more backup nodes that continuously replicate data in the background. If the primary node fails, a replica can be promoted and take over.',
      },
      {
        type: 'paragraph',
        text: 'This gives the system both scalability and resiliency. Sharding distributes the data across machines, while replication helps keep each partition available during failures.',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'Sharding helps with horizontal scaling.',
          'Replication helps with high availability.',
          'A shard can have a primary node and multiple replica nodes.',
          'If a primary node fails, a replica can take its place.',
        ],
      },
      {
        type: 'heading',
        id: 'the-problem-with-cross-shard-queries',
        level: 2,
        text: 'The Problem with Cross-Shard Queries',
      },
      {
        type: 'paragraph',
        text: 'Sharding introduces an important challenge: combining data across shards becomes harder. If one query needs data from shard 1 and shard 3, the database or client has to coordinate multiple requests and combine the results.',
      },
      {
        type: 'paragraph',
        text: 'This is especially painful for joins. In a traditional relational database, joins are common and convenient. In a distributed sharded database, joins across partitions can be expensive because data lives on different machines.',
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Design implication',
        text: 'When designing for sharded databases, try to minimize **cross-shard** joins and complex SQL operations. Prefer data models that allow simple lookups by key.',
      },
      {
        type: 'heading',
        id: 'mongodb-sharding',
        level: 2,
        text: 'MongoDB Sharding',
      },
      {
        type: 'paragraph',
        text: 'MongoDB is a NoSQL database designed with scalability in mind. In a sharded MongoDB deployment, application servers commonly communicate through a routing process called `mongos`.',
      },
      {
        type: 'paragraph',
        text: 'The mongos process is responsible for routing application requests to the correct shard. It knows the partitioning scheme and decides which replica set should receive each request.',
      },
      {
        type: 'image',
        src: '/images/blog/mongodb-sharded-cluster.svg',
        alt: 'MongoDB sharded cluster with mongos routers, config servers, and replica sets',
        caption:
          'MongoDB uses mongos routers, config servers, and replica sets to distribute data.',
        width: 1200,
        height: 675,
      },
      {
        type: 'heading',
        id: 'mongodb-replica-sets',
        level: 3,
        text: 'MongoDB Replica Sets',
      },
      {
        type: 'paragraph',
        text: 'In MongoDB, a shard is typically implemented as a replica set. A replica set contains a primary node and multiple secondary nodes.',
      },
      {
        type: 'paragraph',
        text: 'The primary node handles writes, while secondary nodes replicate data from the primary. If the primary fails, the secondaries can automatically elect a new primary.',
      },
      {
        type: 'paragraph',
        text: 'This election process is why production **replica sets** usually contain at least three voting members. With three nodes, the system can still reach a majority if one node fails.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'High availability',
        text: 'A MongoDB primary may look like a single point of failure, but replica set elections allow a new primary to be selected automatically when failures occur.',
      },
      {
        type: 'heading',
        id: 'mongodb-config-servers',
        level: 3,
        text: 'MongoDB Config Servers',
      },
      {
        type: 'paragraph',
        text: 'MongoDB also needs to store metadata about the cluster. This includes information about which shard owns which data ranges and how mongos should route requests.',
      },
      {
        type: 'paragraph',
        text: 'That metadata is stored in **config servers**. Like other critical components, config servers are usually deployed redundantly so that the cluster can tolerate failures.',
      },
      {
        type: 'paragraph',
        text: 'The result is a distributed architecture with routers, config servers, replica sets, primaries, and secondaries. It is powerful, but it also requires operational maturity.',
      },
      {
        type: 'heading',
        id: 'cassandra-ring-architecture',
        level: 2,
        text: 'Cassandra Ring Architecture',
      },
      {
        type: 'paragraph',
        text: 'Cassandra solves the high availability problem differently. Instead of relying on one primary node per replica set, Cassandra uses a **ring architecture** where every node can accept requests.',
      },
      {
        type: 'paragraph',
        text: 'Data is distributed across nodes in the ring, and each piece of data is replicated to multiple nodes for redundancy. This means one node does not hold the only copy of a dataset.',
      },
      {
        type: 'image',
        src: '/images/blog/cassandra-ring-architecture.svg',
        alt: 'Cassandra ring architecture with distributed nodes and replicated data',
        caption: 'Cassandra distributes and replicates data across a ring of nodes.',
        width: 1200,
        height: 675,
      },
      {
        type: 'paragraph',
        text: 'Because any node can act as an entry point for the application, Cassandra avoids having a single primary server for the entire system. This improves availability, especially in large distributed deployments.',
      },
      {
        type: 'heading',
        id: 'eventual-consistency',
        level: 2,
        text: 'Eventual Consistency',
      },
      {
        type: 'paragraph',
        text: 'Cassandra’s architecture comes with an important trade-off: **eventual consistency**. Since data is replicated across multiple nodes, it may take some time for all replicas to receive the latest update.',
      },
      {
        type: 'paragraph',
        text: 'For example, an application might write data to one node and immediately read from another node that has not received the update yet. In that case, the application may temporarily read stale data.',
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Trade-off',
        text: 'Cassandra favors availability and partition tolerance, but applications must be comfortable with eventual consistency or carefully configure consistency levels.',
      },
      {
        type: 'paragraph',
        text: 'This architecture works well when a small delay between writing data and reading it back is acceptable. It is less suitable for use cases that require strict read-after-write consistency everywhere.',
      },
      {
        type: 'heading',
        id: 'nosql-does-not-always-mean-no-sql',
        level: 2,
        text: 'NoSQL Does Not Always Mean No SQL',
      },
      {
        type: 'paragraph',
        text: 'The term NoSQL is sometimes misleading. Many modern NoSQL databases provide query languages that look like SQL or support SQL-like capabilities. The main difference is usually not the absence of SQL, but the distributed data model and scalability trade-offs.',
      },
      {
        type: 'paragraph',
        text: 'Some systems can perform joins across shards, but those operations are usually expensive. The more distributed the data is, the more costly it becomes to combine it dynamically.',
      },
      {
        type: 'paragraph',
        text: 'For this reason, scalable database design often favors access patterns where a request can be answered using one or a few key-based lookups.',
      },
      {
        type: 'heading',
        id: 'resharding',
        level: 2,
        text: 'The Challenge of Re-Sharding',
      },
      {
        type: 'paragraph',
        text: 'Another challenge in horizontally scaled databases is **re-sharding**. Re-sharding happens when the existing partitioning no longer works well and data must be moved between shards.',
      },
      {
        type: 'paragraph',
        text: 'For example, if you add a new shard to the cluster, the system has to decide which data should move to the new shard and which data should remain on existing shards.',
      },
      {
        type: 'paragraph',
        text: 'Doing this safely is difficult. The system must move data while continuing to serve traffic, avoid losing writes, preserve consistency guarantees, and recover correctly if something fails during the migration.',
      },
      {
        type: 'callout',
        variant: 'danger',
        title: 'Operational complexity',
        text: 'Re-sharding is one of the hardest operational problems in distributed databases. It requires careful planning, monitoring, and fault-tolerant migration mechanisms.',
      },
      {
        type: 'heading',
        id: 'hotspots-and-the-celebrity-problem',
        level: 2,
        text: 'Hotspots and the Celebrity Problem',
      },
      {
        type: 'paragraph',
        text: 'A **hotspot** happens when one shard receives much more traffic than the others. Even if data is evenly distributed, traffic may not be evenly distributed.',
      },
      {
        type: 'paragraph',
        text: 'A common example is the celebrity problem. Imagine a movie database where one very popular actor receives far more traffic than an obscure actor. The shard storing the popular actor’s data may become overloaded while other shards remain mostly idle.',
      },
      {
        type: 'paragraph',
        text: 'This means sharding cannot only consider data size. It also needs to consider access patterns. Some systems monitor shard traffic and automatically rebalance data when hotspots appear.',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'A shard can be overloaded even if it does not store the most data.',
          'Hot keys can create uneven traffic distribution.',
          'Hash-based partitioning helps, but does not solve every hotspot.',
          'Advanced systems may repartition data based on real traffic patterns.',
        ],
      },
      {
        type: 'heading',
        id: 'key-value-access-patterns',
        level: 2,
        text: 'Key-Value Access Patterns',
      },
      {
        type: 'paragraph',
        text: 'NoSQL and sharded databases usually perform best when requests are simple key-value lookups. Instead of designing queries that require many joins, it is often better to design data around the access patterns of the application.',
      },
      {
        type: 'paragraph',
        text: 'For example, instead of joining many tables at request time, the application may store data in a shape that can be fetched directly by userId, orderId, tenantId, or another partition key.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'System design mindset',
        text: 'When designing a scalable data model, start by asking: what are the most common reads and writes, and what key can route those requests efficiently?',
      },
      {
        type: 'heading',
        id: 'schema-flexibility',
        level: 2,
        text: 'Schema Flexibility',
      },
      {
        type: 'paragraph',
        text: 'Some NoSQL databases do not require a strict schema. They may behave more like object stores, where the application writes a document or object under a given key.',
      },
      {
        type: 'paragraph',
        text: 'This gives the application more flexibility, but also shifts responsibility to the client. The application must know how to parse, validate, and evolve the stored data over time.',
      },
      {
        type: 'paragraph',
        text: 'Schema flexibility can be powerful, but it does not remove the need for good data modeling. Without discipline, flexible schemas can become hard to maintain.',
      },
      {
        type: 'heading',
        id: 'denormalization',
        level: 2,
        text: 'Denormalization',
      },
      {
        type: 'paragraph',
        text: '**Denormalization** means duplicating data to make reads faster. Instead of storing data once and joining it at query time, the system stores data in the shape needed by the application.',
      },
      {
        type: 'paragraph',
        text: 'For performance-critical systems, this can be very useful. If one database lookup returns everything needed to fulfill a request, latency is lower and the database does less work.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Why denormalize?',
        text: 'Denormalization is often used to optimize read-heavy workloads where performance and scalability matter more than storage efficiency.',
      },
      {
        type: 'heading',
        id: 'denormalization-tradeoffs',
        level: 3,
        text: 'Denormalization Trade-offs',
      },
      {
        type: 'paragraph',
        text: 'The biggest downside of denormalization is that updates become harder. If a customer phone number is duplicated across many records, updating it requires changing every copy.',
      },
      {
        type: 'paragraph',
        text: 'This increases the risk of inconsistent data. Some copies may be updated while others are missed, especially if the update process fails halfway through.',
      },
      {
        type: 'paragraph',
        text: 'Denormalization also uses more storage because the same information is repeated in multiple places. Storage is often cheaper than compute, but it is still a trade-off.',
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'Reads can become faster.',
          'Queries can require fewer joins.',
          'Updates become harder.',
          'Data can become inconsistent if copies are not updated correctly.',
          'Storage usage increases because data is duplicated.',
        ],
      },
      {
        type: 'heading',
        id: 'normalized-vs-denormalized',
        level: 2,
        text: 'Normalized vs Denormalized Data',
      },
      {
        type: 'paragraph',
        text: 'There is no universal answer to whether data should be normalized or denormalized. Normalized models are easier to update and usually more space efficient. Denormalized models can be faster for reads and easier to scale when queries are simple.',
      },
      {
        type: 'table',
        headers: ['', 'Normalized', 'Denormalized'],
        rows: [
          ['Updates', 'easy: one copy to change', 'harder: every copy must change'],
          ['Reads', 'may need joins', 'faster, fewer joins'],
          ['Storage', 'space efficient', 'more storage, data is duplicated'],
          ['Consistency risk', 'low', 'copies can drift if an update is missed'],
          [
            'Scaling',
            'joins get expensive once data is sharded',
            'easier when queries are simple lookups',
          ],
          [
            'Start here when',
            'update correctness and simplicity matter',
            'specific read paths need more performance',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: 'A practical approach is to start with a normalized model when update correctness and simplicity matter. Then denormalize selectively for the specific read paths that need better performance.',
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Interview tip',
        text: 'In system design discussions, do not say denormalization is always better for scale. Explain the trade-offs: faster reads, harder updates, more duplication, and potential consistency issues.',
      },
      {
        type: 'heading',
        id: 'practical-guidance',
        level: 2,
        text: 'Practical Guidance',
      },
      {
        type: 'paragraph',
        text: 'When designing a scalable database architecture, think about the access patterns first. The shape of the data should follow the way the application reads and writes it.',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Choose a partition key that routes most requests to a single shard.',
          'Avoid cross-shard joins when possible.',
          'Use replication to improve availability inside each shard.',
          'Plan for re-sharding before the system becomes too large.',
          'Monitor hotspots and rebalance data when necessary.',
          'Use denormalization selectively for critical read paths.',
          'Understand the consistency model of the database you choose.',
        ],
      },
      {
        type: 'heading',
        id: 'conclusion',
        level: 2,
        text: 'Conclusion',
      },
      {
        type: 'paragraph',
        text: 'Sharding is one of the fundamental ideas behind modern scalable databases. It allows data to be partitioned across many machines, making it possible to scale beyond a single database host.',
      },
      {
        type: 'paragraph',
        text: 'Systems like MongoDB and Cassandra show different approaches to distributed database design. MongoDB uses routers, config servers, shards, and replica sets. Cassandra uses a ring architecture where nodes can accept requests and data is replicated across the cluster.',
      },
      {
        type: 'paragraph',
        text: 'These architectures improve scalability and availability, but they introduce trade-offs around joins, consistency, re-sharding, hotspots, and operational complexity.',
      },
      {
        type: 'quote',
        text: 'Scalable database design is not only about storing more data. It is about choosing data models, partition keys, and consistency trade-offs that match the access patterns of the system.',
      },
    ],
  },
  {
    slug: 'cap-theorem-consistency-availability-partition-tolerance',
    title: 'CAP Theorem: Consistency, Availability, and Partition Tolerance',
    description:
      'A practical introduction to the CAP theorem and how databases such as MySQL, MongoDB, and Cassandra make trade-offs between consistency, availability, and partition tolerance.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2026-02-23',
    readingTime: '8 min',
    tags: ['System Design', 'Databases', 'Distributed Systems', 'CAP Theorem'],
    cover: {
      src: '/images/blog/cap-theorem.svg',
      alt: 'Diagram representing the CAP theorem with consistency, availability, and partition tolerance',
      caption: 'CAP theorem explains the trade-offs distributed databases make.',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'heading',
        id: 'introduction',
        level: 2,
        text: 'Introduction',
      },
      {
        type: 'paragraph',
        text: 'When designing distributed systems, one of the most important ideas to understand is the CAP theorem. It describes a fundamental trade-off between three properties: **consistency**, **availability**, and **partition tolerance**.',
      },
      {
        type: 'paragraph',
        text: 'The simplified version of the CAP theorem says that in a distributed system, you can strongly guarantee only two of these three properties at the same time.',
      },
      {
        type: 'list',
        ordered: false,
        items: ['Consistency', 'Availability', 'Partition tolerance'],
      },
      {
        type: 'image',
        src: '/images/blog/cap-theorem-diagram.svg',
        alt: 'CAP theorem diagram showing consistency, availability, and partition tolerance',
        caption: 'CAP theorem is about choosing trade-offs in distributed systems.',
        width: 1200,
        height: 675,
      },
      {
        type: 'heading',
        id: 'what-is-consistency',
        level: 2,
        text: 'What Is Consistency?',
      },
      {
        type: 'paragraph',
        text: 'Consistency means that every read receives the most recent write. If a client writes data and immediately reads it back, the system should return the updated value.',
      },
      {
        type: 'paragraph',
        text: 'In a strongly consistent system, all clients see the same data at the same time. This is especially important for systems where stale data can cause serious problems, such as banking, payments, inventory, or account balances.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Simple definition',
        text: 'Consistency means that after a successful write, future reads should return that updated value.',
      },
      {
        type: 'heading',
        id: 'what-is-availability',
        level: 2,
        text: 'What Is Availability?',
      },
      {
        type: 'paragraph',
        text: 'Availability means that the system continues to respond to requests, even when some parts of the system fail.',
      },
      {
        type: 'paragraph',
        text: 'In the context of CAP theorem, availability does not simply mean good uptime. It means that every request to a non-failing node should receive a response, even if the system is experiencing network problems or partial failures.',
      },
      {
        type: 'paragraph',
        text: 'Highly available systems try to avoid single points of failure and keep serving traffic as long as possible.',
      },
      {
        type: 'heading',
        id: 'what-is-partition-tolerance',
        level: 2,
        text: 'What Is Partition Tolerance?',
      },
      {
        type: 'paragraph',
        text: 'Partition tolerance means that the system continues operating even when network partitions happen. A **network partition** occurs when nodes in a distributed system cannot communicate with each other.',
      },
      {
        type: 'paragraph',
        text: 'This is important because distributed systems run across multiple machines, racks, data centers, or regions. Network failures can and do happen.',
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Important',
        text: 'In real distributed systems, network partitions are not optional. If your system runs across multiple machines, you must assume communication can fail.',
      },
      {
        type: 'heading',
        id: 'the-core-tradeoff',
        level: 2,
        text: 'The Core Trade-off',
      },
      {
        type: 'paragraph',
        text: 'The classic CAP theorem says that during a network partition, a distributed system must choose between consistency and availability.',
      },
      {
        type: 'table',
        headers: ['During a partition', 'What the system does', 'The cost'],
        rows: [
          [
            'Choose **consistency** (CP)',
            'rejects or delays some requests to avoid stale or conflicting data',
            'temporarily unavailable for some requests',
          ],
          [
            'Choose **availability** (AP)',
            'keeps accepting requests even though some nodes have not synchronized yet',
            'may return stale data, or accept writes that need reconciliation later',
          ],
        ],
      },
      {
        type: 'paragraph',
        text: '**Partition tolerance** is usually not optional: networks fail, so a distributed system has to be ready for partitions.',
      },
      {
        type: 'heading',
        id: 'mysql-and-traditional-relational-databases',
        level: 2,
        text: 'MySQL and Traditional Relational Databases',
      },
      {
        type: 'paragraph',
        text: 'A traditional single-node relational database like MySQL is usually strongly consistent. When you write data and then read it back from the same database host, you expect to see the latest value immediately.',
      },
      {
        type: 'paragraph',
        text: 'This kind of database can also be highly available in a practical sense if the host is stable, monitored, backed up, and possibly replicated to a standby server.',
      },
      {
        type: 'paragraph',
        text: 'However, classic MySQL deployments are not naturally partition tolerant in the same way that distributed databases are. Horizontally partitioning MySQL across many machines is possible, but it adds complexity.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Good fit',
        text: 'If consistency matters more than massive horizontal scaling, databases like MySQL, PostgreSQL, or Oracle can be excellent choices.',
      },
      {
        type: 'heading',
        id: 'cassandra-and-eventual-consistency',
        level: 2,
        text: 'Cassandra and Eventual Consistency',
      },
      {
        type: 'paragraph',
        text: 'Cassandra makes a different trade-off. It is designed to be highly available and partition tolerant. Nodes are arranged in a distributed architecture where multiple machines can accept requests.',
      },
      {
        type: 'paragraph',
        text: 'The trade-off is consistency. Cassandra commonly uses **eventual consistency**, which means that after a write, it may take some time before all replicas see the latest value.',
      },
      {
        type: 'paragraph',
        text: 'For example, an application might write data to one node and immediately read from another node that has not received the update yet. In that case, the application may temporarily see stale data.',
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Trade-off',
        text: 'Cassandra is a good fit when availability and horizontal scalability matter more than immediate consistency.',
      },
      {
        type: 'heading',
        id: 'mongodb-and-failover',
        level: 2,
        text: 'MongoDB and Failover',
      },
      {
        type: 'paragraph',
        text: 'MongoDB often uses **replica sets**, where one node acts as the primary and other nodes act as secondaries. The primary receives writes, while secondaries replicate data from it.',
      },
      {
        type: 'paragraph',
        text: 'If the primary node fails, the replica set can elect a new primary automatically. In practice, this failover can happen quickly, but there may still be a short period where writes are unavailable.',
      },
      {
        type: 'paragraph',
        text: 'From a CAP theorem perspective, this means MongoDB often favors consistency and partition tolerance over perfect availability during failover. The system may briefly stop accepting writes until a new primary is elected.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Practical reality',
        text: 'MongoDB may look like it has a single point of failure because of the primary node, but replica set elections are designed to replace that primary quickly.',
      },
      {
        type: 'heading',
        id: 'cap-theorem-is-not-absolute-in-practice',
        level: 2,
        text: 'CAP Theorem Is Not Absolute in Practice',
      },
      {
        type: 'paragraph',
        text: 'The CAP theorem is useful, but it is also easy to oversimplify. Modern databases are much more sophisticated than the basic triangle suggests.',
      },
      {
        type: 'paragraph',
        text: 'Many databases allow you to tune consistency, replication, failover behavior, read preferences, and durability guarantees. This means the real-world trade-offs are often more nuanced than simply choosing two letters from CAP.',
      },
      {
        type: 'paragraph',
        text: 'For example, some systems can behave more consistently for some operations and more available for others. Some databases allow different consistency levels per query.',
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Important nuance',
        text: 'CAP theorem is still valuable, but modern databases often give you configurable trade-offs rather than one fixed behavior.',
      },
      {
        type: 'heading',
        id: 'choosing-the-right-database',
        level: 2,
        text: 'Choosing the Right Database',
      },
      {
        type: 'paragraph',
        text: 'The best database depends on the requirements of the system. If strong consistency is critical and the system does not need massive horizontal scale, a relational database may be the best choice.',
      },
      {
        type: 'paragraph',
        text: 'If the system needs to scale across many machines or regions and can tolerate temporary stale reads, a distributed NoSQL database may be a better fit.',
      },
      {
        type: 'table',
        headers: ['Choose', 'When', 'Trade-off to accept'],
        rows: [
          [
            'MySQL, PostgreSQL or Oracle',
            'strong consistency and transactional correctness are critical',
            'horizontal partitioning is possible but adds complexity',
          ],
          [
            'Cassandra',
            'high availability, horizontal scaling and partition tolerance matter more than immediate consistency',
            'eventual consistency: reads can be temporarily stale',
          ],
          [
            'MongoDB',
            'you want document modeling, sharding, replica sets and automatic failover',
            'writes can be briefly unavailable while a new primary is elected',
          ],
        ],
      },
      {
        type: 'heading',
        id: 'conclusion',
        level: 2,
        text: 'Conclusion',
      },
      {
        type: 'paragraph',
        text: 'CAP theorem is a useful mental model for understanding distributed databases. It forces us to think about consistency, availability, and partition tolerance as trade-offs rather than free guarantees.',
      },
      {
        type: 'paragraph',
        text: 'Traditional relational databases usually provide strong consistency and simple transactional behavior, but horizontal partitioning can be harder. Distributed databases like Cassandra provide high availability and partition tolerance, but often rely on eventual consistency.',
      },
      {
        type: 'paragraph',
        text: 'Modern databases blur the lines by offering configurable consistency and sophisticated failover mechanisms. Still, the core lesson remains the same: every distributed database makes trade-offs.',
      },
      {
        type: 'quote',
        text: 'CAP theorem is not about choosing the best database in general. It is about choosing the right trade-offs for your system.',
      },
    ],
  },
  {
    slug: 'proxy-vs-reverse-proxy',
    title: 'Proxy vs Reverse Proxy',
    description:
      'What actually happens when traffic goes through a forward proxy or a reverse proxy: the two TCP connections, who sees whose IP, and why load balancers, API gateways, CDNs and service meshes are all proxies.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2025-07-21',
    readingTime: '8 min',
    tags: ['Networking', 'System Design', 'Proxies', 'Load Balancing'],
    cover: {
      src: '/images/blog/proxy-vs-reverse-proxy-cover.svg',
      alt: 'Client to forward proxy, across the internet, to a reverse proxy in front of three servers',
      caption: 'A proxy hides the client. A reverse proxy hides the servers.',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'heading',
        id: 'what-is-a-proxy',
        level: 2,
        text: 'What Is a Proxy (Forward Proxy)?',
      },
      {
        type: 'paragraph',
        text: 'A **proxy** is a server that makes requests **on behalf of the client**. That sounds simple, but there is a lot hiding inside that sentence.',
      },
      {
        type: 'paragraph',
        text: 'You (the client) want to access a server: `You → google.com`. Simple enough. But when you introduce a proxy, it becomes `You → Proxy → google.com`, and things change fundamentally.',
      },
      {
        type: 'image',
        src: '/images/blog/forward-proxy-mental-model.svg',
        alt: 'Forward proxy: the client opens a TCP connection to the proxy, which opens a second one to google.com',
        caption:
          'Two TCP connections: one from you to the proxy, one from the proxy to the server.',
        width: 1200,
        height: 675,
      },
      {
        type: 'heading',
        id: 'what-actually-happens-proxy',
        level: 2,
        text: 'What Actually Happens (Low-Level)',
      },
      {
        type: 'paragraph',
        text: 'From a networking perspective, the request goes through three steps:',
      },
      {
        type: 'steps',
        items: [
          {
            title: 'The client opens a TCP connection to the proxy',
            text: 'Not to Google. At the transport layer, the only machine the client talks to is the proxy.',
            code: 'Client → Proxy    ✓  (TCP connection)\nClient → Google   ✗',
          },
          {
            title: 'It sends an HTTP request for Google',
            text: 'Inside that connection, the client asks for Google. So at **Layer 4 (TCP)** it is talking to the proxy, and at **Layer 7 (HTTP)** it is asking for Google.',
            code: 'GET http://google.com/\nHost: google.com',
          },
          {
            title: 'The proxy does the actual work',
            text: 'It reads your request, opens **another TCP connection** to google.com, forwards the request, gets the response and sends it back to you.',
            code: 'Proxy → google.com',
          },
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Key insight',
        text: 'From Google’s perspective, the request came from the **proxy**, not from you. Google sees the proxy IP, and the proxy sees your IP.',
      },
      {
        type: 'paragraph',
        text: 'So in a proxy setup, the client knows the destination server, but the server does not know the client, unless the proxy adds a header like `X-Forwarded-For`.',
      },
      {
        type: 'heading',
        id: 'why-use-a-proxy',
        level: 2,
        text: 'Why Use a Proxy?',
      },
      {
        type: 'image',
        src: '/images/blog/why-use-a-proxy.svg',
        alt: 'Forward proxy used by several clients: it caches, logs, filters and inspects traffic before reaching example.com',
        caption:
          'One proxy in front of many clients can cache, log, filter and inspect their traffic.',
        width: 1200,
        height: 675,
      },
      {
        type: 'table',
        headers: ['Use', 'What the proxy does', 'Example / caveat'],
        rows: [
          [
            'Anonymity (sort of)',
            'hides your IP behind its own',
            'weak: if the proxy logs you or adds headers, you are exposed. You are only as anonymous as the proxy is trustworthy.',
          ],
          [
            'Caching',
            'stores responses and serves repeated requests directly',
            'Employee A fetches `example.com/image.png`; Employee B gets the same image straight from the proxy: faster and cheaper.',
          ],
          [
            'Logging / observability',
            'records latency, failures, retries and traffic patterns',
            'huge in microservices: `Service → Proxy (sidecar) → Other Service`, which is exactly what **Envoy** and **Istio** do.',
          ],
          [
            'Security / filtering',
            'blocks websites, inspects traffic, enforces policies',
            'corporate networks',
          ],
          ['Debugging', 'intercepts requests, inspects payloads, modifies traffic', '**Fiddler**'],
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Important trade-off',
        text: 'A proxy adds latency, complexity and another failure point. It is always a trade-off.',
      },
      {
        type: 'heading',
        id: 'what-is-a-reverse-proxy',
        level: 2,
        text: 'What Is a Reverse Proxy (The Flip Side)?',
      },
      {
        type: 'paragraph',
        text: 'A **reverse proxy** is a server that receives requests **on behalf of backend servers**. Instead of `Client → Server`, you have `Client → Reverse Proxy → Backend Servers`.',
      },
      {
        type: 'image',
        src: '/images/blog/reverse-proxy-mental-model.svg',
        alt: 'Reverse proxy: the client only talks to google.com, which routes to servers A, B and C in a private network',
        caption:
          'The client only ever talks to the reverse proxy. The real servers stay in a private network.',
        width: 1200,
        height: 675,
      },
      {
        type: 'steps',
        items: [
          {
            title: 'The client connects',
            text: 'The client connects to google.com, which is actually the reverse proxy. The client thinks: “this is the server”.',
            code: 'Client → google.com (reverse proxy)',
          },
          {
            title: 'The reverse proxy routes',
            text: 'Internally, it forwards each request to one of the backends. The client has **zero idea** which one handled it.',
            code: 'Reverse Proxy → Server A\nReverse Proxy → Server B\nReverse Proxy → Server C',
          },
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Key insight',
        text: 'In a reverse proxy setup, the client does not know the real server, but the server knows the client (through the proxy).',
      },
      {
        type: 'heading',
        id: 'proxy-vs-reverse-proxy',
        level: 2,
        text: 'Proxy vs Reverse Proxy at a Glance',
      },
      {
        type: 'table',
        headers: ['', 'Proxy (forward)', 'Reverse proxy'],
        rows: [
          ['Acts on behalf of', 'the client', 'the backend servers'],
          ['Hides', 'the **client**', 'the **server**'],
          ['Client knows the real server', 'yes', 'no'],
          [
            'Server knows the real client',
            'no, unless `X-Forwarded-For` is added',
            'yes, through the proxy',
          ],
          [
            'Typical examples',
            'company proxy, Fiddler, Envoy sidecar',
            'Nginx, HAProxy, Cloudflare, Akamai',
          ],
        ],
      },
      {
        type: 'heading',
        id: 'why-reverse-proxies-are-everywhere',
        level: 2,
        text: 'Why Reverse Proxies Are Everywhere',
      },
      {
        type: 'paragraph',
        text: 'This is where things get powerful.',
      },
      {
        type: 'image',
        src: '/images/blog/why-reverse-proxies-are-everywhere.svg',
        alt: 'Reverse proxy as an API gateway: terminates TLS, balances, caches and rate limits, routing paths to services',
        caption:
          'A single entry point can terminate TLS, balance load, cache, rate limit and route by path.',
        width: 1200,
        height: 675,
      },
      {
        type: 'table',
        headers: ['Use', 'How it works', 'Example'],
        rows: [
          [
            'Load balancing',
            'distributes requests across servers: request 1 → server A, request 2 → server B, request 3 → server C',
            '**Nginx**, **HAProxy**',
          ],
          [
            'Path-based routing (API gateway)',
            'routes by path: `/users` → user service, `/orders` → order service, `/payments` → payment service',
            'how microservices routing works',
          ],
          [
            'CDN',
            'a global reverse proxy: `Client → CDN Edge → Origin Server`. Most of the time, you do not even hit the real server.',
            '**Cloudflare**, **Akamai**',
          ],
          ['Caching', 'caches HTML, images and API responses', 'reduces backend load massively'],
          [
            'SSL termination',
            'decrypts TLS and forwards plain HTTP internally',
            'simplifies backend servers',
          ],
          [
            'Canary releases / A-B testing',
            'sends 90% of traffic to the old version and 10% to the new one',
            'all controlled at the proxy layer',
          ],
          [
            'Security layer',
            'blocks malicious traffic, rate limits, filters requests',
            'protects every service behind it',
          ],
        ],
      },
      {
        type: 'heading',
        id: 'real-world-architecture',
        level: 2,
        text: 'Real-World Architecture',
      },
      {
        type: 'paragraph',
        text: 'In reality, you often have both, with layers on layers:',
      },
      {
        type: 'code',
        language: 'text',
        code: 'Client → Proxy → Reverse Proxy → Backend',
      },
      {
        type: 'steps',
        items: [
          {
            title: 'Your company proxy',
            text: 'a forward proxy, on the client side.',
          },
          {
            title: 'The internet',
          },
          {
            title: 'A CDN',
            text: 'a reverse proxy, at the edge.',
          },
          {
            title: 'A load balancer',
            text: 'a reverse proxy, in front of your services.',
          },
          {
            title: 'The backend servers',
          },
        ],
      },
      {
        type: 'quote',
        text: 'A proxy is a **client-side** abstraction. A reverse proxy is a **server-side** abstraction.',
      },
      {
        type: 'paragraph',
        text: 'Next: load balancers are the most common reverse proxy, and the layer they work at changes everything. See [Layer 4 vs Layer 7 load balancers](/posts/layer-4-vs-layer-7-load-balancers).',
      },
    ],
  },
  {
    slug: 'layer-4-vs-layer-7-load-balancers',
    title: 'Layer 4 vs Layer 7 Load Balancers',
    description:
      'What a load balancer actually sees at the transport layer versus the application layer: connection mapping, per-request routing, TLS termination, the trade-offs of each, and why most systems end up using both.',
    author: {
      name: 'Amin Hlel',
    },
    publishedAt: '2025-12-28',
    readingTime: '10 min',
    tags: ['Networking', 'System Design', 'Load Balancing', 'Proxies'],
    cover: {
      src: '/images/blog/layer-4-vs-layer-7-load-balancers-cover.svg',
      alt: 'Layer 4 forwards opaque bytes by IP and port, Layer 7 reads each HTTP request and routes it',
      caption: 'Layer 4 moves bytes. Layer 7 reads requests.',
      width: 1200,
      height: 675,
    },
    content: [
      {
        type: 'paragraph',
        text: 'Before anything else, anchor this: a **load balancer** is just a special kind of [reverse proxy](/posts/proxy-vs-reverse-proxy). It sits between clients and servers and decides **where requests go**.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Always true',
        text: 'Every load balancer is a reverse proxy, but not every reverse proxy is a load balancer.',
      },
      {
        type: 'heading',
        id: 'where-this-fits',
        level: 2,
        text: 'Where This Fits in the Network Stack',
      },
      {
        type: 'paragraph',
        text: 'We care about two layers of the OSI model: **Layer 4 (transport)**, which is TCP and UDP, and **Layer 7 (application)**, which is HTTP, gRPC, WebSockets and so on. That distinction is everything.',
      },
      {
        type: 'image',
        src: '/images/blog/what-each-layer-sees.svg',
        alt: 'Layer 7 sees HTTP methods, paths, headers and body; Layer 4 only sees IP addresses and ports',
        caption:
          'A Layer 4 balancer only sees addresses and ports. A Layer 7 balancer reads the request itself.',
        width: 1200,
        height: 675,
      },
      {
        type: 'heading',
        id: 'what-is-a-load-balancer',
        level: 2,
        text: 'What Is a Load Balancer?',
      },
      {
        type: 'paragraph',
        text: 'A load balancer distributes requests across multiple backend servers for **scalability**, **availability** and **fault tolerance**. Instead of `Client → Server A`, you get `Client → Load Balancer → Server A / B / C`. The client does not care how many servers exist.',
      },
      {
        type: 'heading',
        id: 'layer-4-load-balancer',
        level: 2,
        text: 'Layer 4 Load Balancer (Transport-Level)',
      },
      {
        type: 'paragraph',
        text: 'A Layer 4 load balancer only understands **IP addresses, ports, TCP/UDP connections and raw segments**. It does not understand HTTP, URLs, headers, JSON, or anything else inside the payload. To it, everything is just “a stream of bytes”.',
      },
      {
        type: 'heading',
        id: 'connection-mapping',
        level: 3,
        text: 'How It Works: Connection Mapping',
      },
      {
        type: 'steps',
        items: [
          {
            title: 'The client opens a TCP connection to the load balancer',
          },
          {
            title: 'The load balancer picks one backend',
            text: 'and opens (or reuses) one connection to it.',
          },
          {
            title: 'It maps the two connections together',
            text: 'Every packet from the client is forwarded to the same backend, and every response goes back to the client. The mapping stays until the connection closes.',
            code: '(Client connection) ↔ (Backend connection)',
          },
        ],
      },
      {
        type: 'heading',
        id: 'sticky-per-connection',
        level: 3,
        text: 'Sticky per Connection',
      },
      {
        type: 'paragraph',
        text: 'If you send request 1, request 2 and request 3 on the **same TCP connection**, they all go to the **same backend**, because Layer 4 cannot tell where one request ends and another begins.',
      },
      {
        type: 'paragraph',
        text: 'Even `GET /users` is just TCP segments to it (segment 1, segment 2, segment 3). It does not know it is HTTP, that it is a GET, or what the path is. It just does `read → forward → read → forward`.',
      },
      {
        type: 'paragraph',
        text: 'Only a **new** TCP connection gets a new load balancing decision: connection 1 can go to server A, and connection 2 to server B.',
      },
      {
        type: 'image',
        src: '/images/blog/layer-4-connection-mapping.svg',
        alt: 'Layer 4: all requests on one TCP connection go to server A; a new connection may go to server B',
        caption:
          'Every request on connection 1 lands on server A. Only a new connection gets a new decision.',
        width: 1200,
        height: 675,
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Key insight',
        text: 'Layer 4 balances **connections**, not requests.',
      },
      {
        type: 'heading',
        id: 'layer-7-load-balancer',
        level: 2,
        text: 'Layer 7 Load Balancer (Application-Level)',
      },
      {
        type: 'paragraph',
        text: 'Now we go smarter, and heavier. Layer 7 understands HTTP methods (`GET`, `POST`), paths (`/users`), headers, cookies and the body. It understands **meaning**.',
      },
      {
        type: 'heading',
        id: 'layer-7-how-it-works',
        level: 3,
        text: 'How It Works',
      },
      {
        type: 'steps',
        items: [
          {
            title: 'Establish the TCP connection',
          },
          {
            title: 'Decrypt TLS',
            text: 'if the traffic is HTTPS. This is important, see TLS termination below.',
          },
          {
            title: 'Read and buffer until the full request has arrived',
            text: 'Even if the request is split across many TCP segments, Layer 7 assembles the **logical request**: `read → buffer → assemble`.',
            code: 'GET /users HTTP/1.1\nHost: example.com',
          },
          {
            title: 'Parse the request',
            text: 'and detect where it ends.',
          },
          {
            title: 'Decide which backend handles it',
            text: 'for example `/api` → server A, `/analytics` → server B.',
          },
          {
            title: 'Forward the request',
          },
        ],
      },
      {
        type: 'heading',
        id: 'per-request-routing',
        level: 3,
        text: 'Per-Request Routing',
      },
      {
        type: 'paragraph',
        text: 'Because it sees every request, Layer 7 can send requests from the **same TCP connection** to **different backends**:',
      },
      {
        type: 'code',
        language: 'text',
        code: 'GET /users   → Server A\nGET /images  → Server B\nPOST /upload → Server C',
      },
      {
        type: 'paragraph',
        text: 'This is huge: unlike Layer 4, no stickiness is required, and you get full flexibility.',
      },
      {
        type: 'image',
        src: '/images/blog/layer-7-request-routing.svg',
        alt: 'Layer 7: one client connection carries three requests that are routed to three different servers',
        caption: 'One connection, three requests, three different backends.',
        width: 1200,
        height: 675,
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Key difference',
        text: 'Layer 7 balances **requests**, not connections.',
      },
      {
        type: 'heading',
        id: 'tls-termination',
        level: 3,
        text: 'TLS Termination',
      },
      {
        type: 'paragraph',
        text: 'To read requests, Layer 7 must decrypt HTTPS traffic, so it needs the **SSL certificate** and the **private key**. This is called **TLS termination**.',
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Implication',
        text: 'The load balancer becomes a trusted entity and a security boundary. Some teams do not like that.',
      },
      {
        type: 'heading',
        id: 'trade-offs',
        level: 2,
        text: 'Trade-offs Side by Side',
      },
      {
        type: 'table',
        headers: ['', 'Layer 4', 'Layer 7'],
        rows: [
          ['Balances', '**connections**', '**requests**'],
          [
            'Speed',
            'very fast: no parsing, no buffering, just packet forwarding',
            'adds latency: `receive → buffer → parse → forward`',
          ],
          [
            'Resources',
            'minimal CPU',
            'parsing, buffering and decrypting cost CPU and memory; can become a bottleneck under heavy traffic',
          ],
          [
            'Routing',
            'none: no path, header or user-based routing',
            'by path, headers, cookies or user identity',
          ],
          [
            'Stickiness',
            'all requests on a connection go to the same backend',
            'none required: every request is balanced',
          ],
          [
            'TLS',
            'not decrypted: stays end-to-end, no keys exposed',
            'terminated: the balancer stores certificates and private keys',
          ],
          [
            'Caching',
            'no: it does not know what the data means',
            'yes: static files and API responses',
          ],
          [
            'Protocols',
            'anything: HTTP, gRPC, MySQL, PostgreSQL, custom protocols',
            'only what it understands: unsupported gRPC, WebSockets or custom protocols break',
          ],
          [
            'Backend connections',
            'often dedicated per client connection, can exhaust backend resources',
            'reused across clients',
          ],
          [
            'Microservices',
            'not a great fit: no path routing or API logic',
            'a natural fit: API gateways, service routing, authentication',
          ],
          [
            'Extra',
            'can run in **NAT mode**: rewrites the destination IP and acts like a router',
            'can inspect, validate and filter each request',
          ],
        ],
      },
      {
        type: 'heading',
        id: 'pitfalls',
        level: 2,
        text: 'Pitfalls to Know',
      },
      {
        type: 'heading',
        id: 'protocol-upgrade',
        level: 3,
        text: 'Protocol Upgrades',
      },
      {
        type: 'paragraph',
        text: 'When a connection is upgraded, for example from HTTP to WebSocket, a Layer 7 load balancer may **downgrade to Layer 4 behavior**: it stops inspecting the traffic and just forwards bytes.',
      },
      {
        type: 'callout',
        variant: 'danger',
        title: 'Risk',
        text: 'You lose security rules, filtering and validation. Everything on that connection becomes allowed.',
      },
      {
        type: 'heading',
        id: 'http-smuggling',
        level: 3,
        text: 'HTTP Smuggling',
      },
      {
        type: 'paragraph',
        text: 'HTTP smuggling happens when the load balancer and the backend **disagree on where a request ends**, for example because they interpret `Content-Length` and `Transfer-Encoding` differently.',
      },
      {
        type: 'callout',
        variant: 'danger',
        title: 'Result',
        text: 'Attackers can hide an extra request inside another one, and the backend processes it without the load balancer ever seeing it.',
      },
      {
        type: 'heading',
        id: 'final-mental-model',
        level: 2,
        text: 'Final Mental Model',
      },
      {
        type: 'quote',
        text: '“I move bytes. Don’t ask questions.”',
        cite: 'Layer 4',
      },
      {
        type: 'quote',
        text: '“I understand what you’re saying, and I’ll decide what to do with it.”',
        cite: 'Layer 7',
      },
      {
        type: 'heading',
        id: 'when-to-use-what',
        level: 2,
        text: 'When to Use What',
      },
      {
        type: 'table',
        rowLabels: false,
        headers: ['Use Layer 4 when…', 'Use Layer 7 when…'],
        rows: [
          ['you need speed', 'you need smart routing'],
          ['you do not care about the content', 'you have microservices'],
          ['you want protocol flexibility', 'you want caching'],
          ['you want end-to-end encryption', 'you need API gateway features'],
        ],
      },
      {
        type: 'paragraph',
        text: 'There is no “better” one, only the **right tool for the job**. Most real systems combine both: **Layer 4 as the entry point**, and **Layer 7 for intelligent routing**.',
      },
      {
        type: 'image',
        src: '/images/blog/layer-4-and-layer-7-combined.svg',
        alt: 'Combined setup: a Layer 4 balancer at the edge spreads connections over Layer 7 balancers that route to services',
        caption:
          'A fast Layer 4 entry point in front of Layer 7 balancers that route each request.',
        width: 1200,
        height: 675,
      },
    ],
  },
  ...DATABASE_POSTS,
];
