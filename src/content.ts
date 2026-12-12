export const github = 'https://github.com/tawsif113'
export const linkedin = 'https://linkedin.com/in/tawsifrahman113'
export const academic = 'https://research.tawsifrahman.flaro-tech.com'
export const email = 'tawsifcse113@gmail.com'
export const resume = 'assets/Tawsif_Rahman_Java_Backend_Resume.pdf'
export const lab = github + '/spring-boot-rescue-lab'

export const projects = [
  {
    title: 'NotifyFlow',
    category: 'Full-stack',
    art: 'bell',
    url: github + '/NotifyFlow-Notification-Latency-Simulator',
    summary: 'Send a broadcast from a React dashboard and watch it reach each recipient. WebSocket updates show delivery times as messages arrive.',
    stack: ['React', 'TypeScript', 'Spring Boot', 'RabbitMQ'],
  },
  {
    title: 'Spring Boot Rescue Lab',
    category: 'Backend',
    art: 'database',
    url: lab,
    summary: 'I built an order API with six reproducible failures, then fixed each one and wrote regression tests to show what changed.',
    stack: ['Java 25', 'Spring Boot 4', 'PostgreSQL', 'Redis'],
  },
  {
    title: 'Recipe Finder',
    category: 'Full-stack',
    art: 'cookbook',
    url: github + '/Recipe-Search-Using-Ingredients-with-SSG-and-ISR',
    summary: 'Search for recipes using ingredients you already have. Next.js pre-renders recipe pages and refreshes them as the catalog changes.',
    stack: ['Next.js', 'React', 'MySQL', 'ISR'],
  },
  {
    title: 'Enterprise IAM Lab',
    category: 'Backend',
    art: 'shield',
    url: github + '/enterprise-iam-lab',
    summary: 'Sign in once to an employee portal and a ticket console. A Spring API checks which actions each employee, agent, or administrator can take.',
    stack: ['Keycloak', 'Spring Security', 'OIDC', 'OpenLDAP'],
  },
  {
    title: 'Spring Saga Orchestrator',
    category: 'Backend',
    art: 'parcels',
    url: github + '/spring-saga-orchestrator',
    summary: 'Coordinate orders, inventory, and payments across three services. If a step fails, the system sends events to undo earlier changes.',
    stack: ['Spring Boot', 'RabbitMQ', 'MongoDB'],
  },
  {
    title: 'Next.js Blog',
    category: 'Full-stack',
    art: 'notebook',
    url: github + '/BlogApp-NextJs',
    summary: 'A publishing app with server-rendered post pages and a responsive editor. API routes handle creating, updating, and deleting posts in MySQL.',
    stack: ['Next.js', 'Node.js', 'Tailwind CSS', 'MySQL'],
  },
] as const

export const deliverySteps = [
  ['React dashboard', 'Compose a broadcast and select three recipients. The dashboard sends a single request to the API.', 'POST /api/notification-requests'],
  ['Spring Boot & PostgreSQL', 'The API saves the request and creates a delivery record for each recipient. The dashboard can look these up by notification ID.', 'GET /api/notification-requests/{notificationId}/deliveries'],
  ['RabbitMQ', 'The service publishes notification events. A consumer processes the queued deliveries asynchronously, so the send request can finish first.', 'Publisher → Queue → Consumer'],
  ['WebSocket & React', 'Each recipient subscribes to a separate topic. As updates arrive, React refreshes the delivery status, coverage, and latency on the dashboard.', '/topic/notifications/{tenantId}/{userId}'],
]

export const incidents = [
  {
    title: 'Why did 20 orders need 42 SQL statements?',
    problem: 'Mapping a page of orders to DTOs triggered extra queries for each order’s items and products.',
    fix: 'I paged through IDs first, fetched the related data together, and added a composite PostgreSQL index.',
    result: 'The same 20-order test ran in 3 statements, down from 42.',
    report: 'INC-001-slow-order-search',
  },
  {
    title: 'What happens when a client retries an order?',
    problem: 'When a request timed out after a successful commit, its retry created a second order.',
    fix: 'I paired a customer-scoped idempotency key with a request fingerprint, an advisory lock, and a stored response.',
    result: 'Eight concurrent attempts produced one order, one stock reservation, and seven replayed responses.',
    report: 'INC-002-duplicate-orders',
  },
  {
    title: 'Can two buyers purchase the last item?',
    problem: 'Two transactions could read the same final unit and both confirm a purchase.',
    fix: 'I used a conditional stock update in the order transaction so checking and reserving inventory happen atomically.',
    result: 'One buyer got the item. The other received an insufficient-stock response.',
    report: 'INC-003-inventory-race',
  },
  {
    title: 'Who can read an order?',
    problem: 'The original API relied on a customer ID supplied by the caller.',
    fix: 'I took identity from the authenticated principal, checked ownership in the query, and restricted administrative operations by role.',
    result: 'Spring Security tests verify 401, 403, 404, and 200 responses across anonymous, customer, and admin requests.',
    report: 'INC-004-broken-authorization',
  },
  {
    title: 'What if the broker is offline at checkout?',
    problem: 'A crash between the database commit and the RabbitMQ publish could leave downstream services unaware of an order.',
    fix: 'I saved an outbox event in the order transaction and added publisher confirms, retries, a dead-letter queue, and consumer deduplication.',
    result: 'The database retains the event for later delivery. Consumers can safely handle duplicate messages under at-least-once delivery.',
    report: 'INC-005-lost-events',
  },
  {
    title: 'What happens when a popular cache entry expires?',
    problem: 'Every request in a burst could hit the database while the same Redis key was missing.',
    fix: 'I coordinated cache fills with a short-lived Redis lock, checked the key again after locking, and invalidated cached data after commit.',
    result: 'Twenty-four simultaneous reads of a cold key caused one PostgreSQL load. Reads still work if Redis goes offline.',
    report: 'INC-006-cache-stampede',
  },
]

export const experience = [
  {
    title: 'CRM & sales pipelines',
    text: 'I built lead-to-quote services and configurable assignment rules. Moving a Kanban card now usually updates a single rank instead of reordering the whole column. Each move checks access and stage rules, records an audit trail, and handles retries.',
    tools: 'Spring Boot, PostgreSQL, Redis, Flyway, OpenAPI',
  },
  {
    title: 'Support ticket routing',
    text: 'I built ticket search, forwarding, assignment, and SLA tracking. A min-heap and Redis workload counters route tickets to the least busy available resolver. Asynchronous events keep workloads and notifications up to date when tickets change hands.',
    tools: 'Spring Boot, PostgreSQL, Redis, RabbitMQ, Hibernate',
  },
  {
    title: 'Loan proposals',
    text: 'I built workflows for individual and bulk proposals, from creation through approval. The loan service checks 21 composable business rules for eligibility, limits, installments, insurance, nominees, and disbursement. It also generates monthly proposal numbers atomically.',
    tools: 'Spring Boot, MongoDB, RabbitMQ, DDD, CQRS',
  },
]
