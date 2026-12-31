const now = Date.now()
const hoursAgo = (h) => new Date(now - h * 3600 * 1000).toISOString()

export const CATALOG_PROVIDERS = [
  {
    id: 'aws',
    name: 'AWS',
    streams: ['ai', 'cloud', 'security', 'data', 'web'],
  },
  {
    id: 'azure',
    name: 'Azure',
    streams: ['ai', 'cloud', 'security', 'data'],
  },
  {
    id: 'gcp',
    name: 'Google Cloud',
    streams: ['ai', 'cloud', 'data', 'web'],
  },
  {
    id: 'oci',
    name: 'Oracle Cloud',
    streams: ['ai', 'cloud', 'security', 'data'],
  },
]

export const CATALOG_ARTICLES = [
  {
    id: 'aws-bedrock-agents-2026',
    provider: 'AWS',
    providerId: 'aws',
    stream: 'ai',
    title: 'Building Multi-Agent Workflows with Amazon Bedrock and Step Functions',
    summary:
      'A practical guide to orchestrating specialized AI agents with deterministic guardrails, memory checkpoints, and low-latency tool execution.',
    published_at: hoursAgo(4),
    link: 'https://aws.amazon.com/blogs/machine-learning/',
  },
  {
    id: 'aws-eks-auto-mode',
    provider: 'AWS',
    providerId: 'aws',
    stream: 'cloud',
    title: 'Simplifying Kubernetes Operations with EKS Auto Mode & Karpenter',
    summary:
      'How teams cut cluster maintenance overhead by automating node provisioning, spot fallback, and OS patching across production workloads.',
    published_at: hoursAgo(11),
    link: 'https://aws.amazon.com/blogs/containers/',
  },
  {
    id: 'aws-iam-access-analyzer',
    provider: 'AWS',
    providerId: 'aws',
    stream: 'security',
    title: 'Zero-Trust IAM: Continuous Least-Privilege Audits Across Accounts',
    summary:
      'Use automated policy validation and unused-permission findings to tighten cross-account roles without slowing down developer velocity.',
    published_at: hoursAgo(20),
    link: 'https://aws.amazon.com/blogs/security/',
  },
  {
    id: 'aws-aurora-dsql',
    provider: 'AWS',
    providerId: 'aws',
    stream: 'data',
    title: 'Serverless Distributed SQL: Designing Multi-Region Apps with Sub-10ms Reads',
    summary:
      'Architectural patterns for active-active reads, conflict-free writes, and automatic failover in globally distributed cloud applications.',
    published_at: hoursAgo(34),
    link: 'https://aws.amazon.com/blogs/database/',
  },
  {
    id: 'aws-amplify-gen2-edge',
    provider: 'AWS',
    providerId: 'aws',
    stream: 'web',
    title: 'Full-Stack TypeScript Apps on Edge Runtimes with Zero Config',
    summary:
      'Ship SSR React frontends, real-time subscriptions, and typed APIs from a single repository with instant preview branches.',
    published_at: hoursAgo(52),
    link: 'https://aws.amazon.com/blogs/mobile/',
  },
  {
    id: 'azure-ai-foundry-evals',
    provider: 'Azure',
    providerId: 'azure',
    stream: 'ai',
    title: 'Evaluating Enterprise Copilots in Production with Azure AI Foundry',
    summary:
      'Measure groundedness, latency, and safety scores continuously before rolling out prompt or model updates to your teams.',
    published_at: hoursAgo(6),
    link: 'https://azure.microsoft.com/en-us/blog/',
  },
  {
    id: 'azure-container-apps-gpu',
    provider: 'Azure',
    providerId: 'azure',
    stream: 'cloud',
    title: 'Serverless GPUs on Azure Container Apps: Scale to Zero Inference',
    summary:
      'Run bursty AI and media workloads on demand with per-second billing and built-in HTTP autoscaling.',
    published_at: hoursAgo(16),
    link: 'https://techcommunity.microsoft.com/category/azure',
  },
  {
    id: 'azure-defender-cspm',
    provider: 'Azure',
    providerId: 'azure',
    stream: 'security',
    title: 'Mapping Attack Paths Across Multi-Cloud Environments in Real Time',
    summary:
      'Prioritize the 2% of misconfigurations that actually expose crown-jewel data stores using graph-based risk analysis.',
    published_at: hoursAgo(29),
    link: 'https://www.microsoft.com/en-us/security/blog/',
  },
  {
    id: 'azure-fabric-realtime',
    provider: 'Azure',
    providerId: 'azure',
    stream: 'data',
    title: 'Streaming Telemetry to Lakehouse Tables in Under a Second',
    summary:
      'Unify event streams, operational databases, and BI dashboards without maintaining brittle ETL glue jobs.',
    published_at: hoursAgo(46),
    link: 'https://blog.fabric.microsoft.com/',
  },
  {
    id: 'gcp-vertex-gemini-context',
    provider: 'Google Cloud',
    providerId: 'gcp',
    stream: 'ai',
    title: 'Context Caching & Grounded Search on Vertex AI: Lower Latency, Lower Cost',
    summary:
      'Keep large codebases and policy manuals warm in model memory to slash token costs and response times on repetitive queries.',
    published_at: hoursAgo(3),
    link: 'https://cloud.google.com/blog/products/ai-machine-learning',
  },
  {
    id: 'gcp-cloud-run-workers',
    provider: 'Google Cloud',
    providerId: 'gcp',
    stream: 'cloud',
    title: 'Running Long-Lived Queue Workers Smoothly on Cloud Run',
    summary:
      'Combine concurrency controls, graceful SIGTERM handling, and VPC egress for resilient background processing.',
    published_at: hoursAgo(14),
    link: 'https://cloud.google.com/blog/products/serverless',
  },
  {
    id: 'gcp-bigquery-iceberg',
    provider: 'Google Cloud',
    providerId: 'gcp',
    stream: 'data',
    title: 'Open Lakehouse Analytics with BigQuery and Apache Iceberg',
    summary:
      'Query open-format tables across clouds with zero data duplication and unified governance.',
    published_at: hoursAgo(27),
    link: 'https://cloud.google.com/blog/products/data-analytics',
  },
  {
    id: 'gcp-firebase-app-hosting',
    provider: 'Google Cloud',
    providerId: 'gcp',
    stream: 'web',
    title: 'Modern Web Hosting with Integrated CDN Caching and Rollbacks',
    summary:
      'Deploy Vite, Next.js, and Astro apps with automatic SSL, preview channels, and instant one-click rollbacks.',
    published_at: hoursAgo(41),
    link: 'https://firebase.blog/',
  },
  {
    id: 'oci-generative-ai-clusters',
    provider: 'Oracle Cloud',
    providerId: 'oci',
    stream: 'ai',
    title: 'Dedicated AI Clusters on OCI: Predictable Throughput for Fine-Tuning',
    summary:
      'Isolate GPU capacity with RDMA networking for high-speed training and private enterprise inference.',
    published_at: hoursAgo(9),
    link: 'https://blogs.oracle.com/ai-and-datascience/',
  },
  {
    id: 'oci-oke-hybrid',
    provider: 'Oracle Cloud',
    providerId: 'oci',
    stream: 'cloud',
    title: 'Hybrid Kubernetes Networking Across OCI Regions and On-Premises',
    summary:
      'Connect workloads securely with private service gateways, automated DNS, and consistent observability.',
    published_at: hoursAgo(23),
    link: 'https://blogs.oracle.com/cloud-infrastructure/',
  },
  {
    id: 'oci-cloud-guard-posture',
    provider: 'Oracle Cloud',
    providerId: 'oci',
    stream: 'security',
    title: 'Automated Drift Remediation with OCI Cloud Guard Recipes',
    summary:
      'Detect public buckets, unencrypted volumes, and risky policies automatically—and remediate them safely.',
    published_at: hoursAgo(38),
    link: 'https://blogs.oracle.com/security/',
  },
  {
    id: 'oci-autonomous-json',
    provider: 'Oracle Cloud',
    providerId: 'oci',
    stream: 'data',
    title: 'JSON Relational Duality: Document Flexibility Meets ACID Guarantees',
    summary:
      'Build fast REST and GraphQL APIs over normalized tables without sacrificing transactional consistency.',
    published_at: hoursAgo(60),
    link: 'https://blogs.oracle.com/database/',
  },
]
