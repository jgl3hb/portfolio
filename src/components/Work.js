import React from 'react';

function GraphRagDiagram() {
  return (
    <svg
      viewBox="0 0 720 120"
      className="w-full h-auto my-4"
      role="img"
      aria-label="Hybrid GraphRAG flow from user query to knowledge graph and pgvector retrieval, execution loop, and grounded response"
    >
      <rect x="8" y="28" width="144" height="64" rx="4" fill="#f9fafb" stroke="#d1d5db" strokeWidth="1.5" />
      <text x="80" y="56" textAnchor="middle" fill="#111827" fontSize="13" fontWeight="600">User Query</text>
      <text x="80" y="74" textAnchor="middle" fill="#4b5563" fontSize="11">Natural language</text>

      <line x1="152" y1="60" x2="188" y2="60" stroke="#6b7280" strokeWidth="1.5" />
      <polygon points="188,55 198,60 188,65" fill="#6b7280" />

      <rect x="198" y="16" width="164" height="88" rx="4" fill="#f9fafb" stroke="#d1d5db" strokeWidth="1.5" />
      <text x="280" y="42" textAnchor="middle" fill="#111827" fontSize="13" fontWeight="600">Hybrid Retrieval</text>
      <text x="280" y="62" textAnchor="middle" fill="#4b5563" fontSize="11">Knowledge Graph</text>
      <text x="280" y="80" textAnchor="middle" fill="#4b5563" fontSize="11">PostgreSQL 16 + pgvector</text>

      <line x1="362" y1="60" x2="398" y2="60" stroke="#6b7280" strokeWidth="1.5" />
      <polygon points="398,55 408,60 398,65" fill="#6b7280" />

      <rect x="408" y="28" width="152" height="64" rx="4" fill="#f9fafb" stroke="#d1d5db" strokeWidth="1.5" />
      <text x="484" y="56" textAnchor="middle" fill="#111827" fontSize="13" fontWeight="600">Execution Loop</text>
      <text x="484" y="74" textAnchor="middle" fill="#4b5563" fontSize="11">Plan, act, evaluate</text>

      <line x1="560" y1="60" x2="592" y2="60" stroke="#6b7280" strokeWidth="1.5" />
      <polygon points="592,55 602,60 592,65" fill="#6b7280" />

      <rect x="602" y="28" width="110" height="64" rx="4" fill="#f9fafb" stroke="#d1d5db" strokeWidth="1.5" />
      <text x="657" y="56" textAnchor="middle" fill="#111827" fontSize="13" fontWeight="600">Answer</text>
      <text x="657" y="74" textAnchor="middle" fill="#4b5563" fontSize="11">Grounded SQL</text>
    </svg>
  );
}

function EtlOrchestrationDiagram() {
  return (
    <svg
      viewBox="0 0 720 120"
      className="w-full h-auto my-4"
      role="img"
      aria-label="Multi-source ETL and agent orchestration flow from external datasets through Python and SQL pipelines to storage and async agent services"
    >
      <rect x="8" y="28" width="144" height="64" rx="4" fill="#f9fafb" stroke="#d1d5db" strokeWidth="1.5" />
      <text x="80" y="56" textAnchor="middle" fill="#111827" fontSize="13" fontWeight="600">Source Data</text>
      <text x="80" y="74" textAnchor="middle" fill="#4b5563" fontSize="11">Multiple feeds</text>

      <line x1="152" y1="60" x2="188" y2="60" stroke="#6b7280" strokeWidth="1.5" />
      <polygon points="188,55 198,60 188,65" fill="#6b7280" />

      <rect x="198" y="28" width="152" height="64" rx="4" fill="#f9fafb" stroke="#d1d5db" strokeWidth="1.5" />
      <text x="274" y="56" textAnchor="middle" fill="#111827" fontSize="13" fontWeight="600">ETL Pipelines</text>
      <text x="274" y="74" textAnchor="middle" fill="#4b5563" fontSize="11">Python, SQL, retries</text>

      <line x1="350" y1="60" x2="386" y2="60" stroke="#6b7280" strokeWidth="1.5" />
      <polygon points="386,55 396,60 386,65" fill="#6b7280" />

      <rect x="396" y="28" width="140" height="64" rx="4" fill="#f9fafb" stroke="#d1d5db" strokeWidth="1.5" />
      <text x="466" y="56" textAnchor="middle" fill="#111827" fontSize="13" fontWeight="600">Data Store</text>
      <text x="466" y="74" textAnchor="middle" fill="#4b5563" fontSize="11">Postgres, Snowflake</text>

      <line x1="536" y1="60" x2="568" y2="60" stroke="#6b7280" strokeWidth="1.5" />
      <polygon points="568,55 578,60 568,65" fill="#6b7280" />

      <rect x="578" y="16" width="134" height="88" rx="4" fill="#f9fafb" stroke="#d1d5db" strokeWidth="1.5" />
      <text x="645" y="42" textAnchor="middle" fill="#111827" fontSize="13" fontWeight="600">Orchestration</text>
      <text x="645" y="62" textAnchor="middle" fill="#4b5563" fontSize="11">Async MCP agents</text>
      <text x="645" y="80" textAnchor="middle" fill="#4b5563" fontSize="11">AWS ECS / EC2 / EFS</text>
    </svg>
  );
}

const CASE_STUDIES = [
  {
    title: 'Hybrid GraphRAG Analytics',
    context: 'RADaR Analytics, 2025–2026',
    diagram: <GraphRagDiagram />,
    problem:
      'Internal teams relied on static Tableau reports and ad-hoc SQL queries, and early Text-to-SQL LLM workflows produced hallucinated joins and unreliable numbers.',
    approach:
      'Moved analytics off legacy BI and Snowflake dependencies onto PostgreSQL 16 with pgvector. Built a hybrid GraphRAG layer pairing vector retrieval with dynamic Knowledge Graphs and Sense-Plan-Act-Evaluate execution loops behind conversational and dashboard interfaces.',
    stack: 'PostgreSQL 16, pgvector, Knowledge Graphs, MCP, Python, D3.js',
    outcome:
      'Replaced static reporting with conversational analytics and eliminated LLM SQL hallucinations in production queries.',
  },
  {
    title: 'ETL and Agent Orchestration',
    context: 'RADaR Analytics, 2025–2026',
    diagram: <EtlOrchestrationDiagram />,
    problem:
      'Disparate marketing datasets arrived in inconsistent formats, and multi-step agentic chat workflows needed reliable routing, memory, and asynchronous execution.',
    approach:
      'Engineered automated multi-source ETL pipelines in Python and SQL with schema optimization and automated error recovery. Built a server-side orchestration layer managing message routing, persistent conversation memory, semantic caching, and async agent invocation deployed on AWS.',
    stack: 'Python, SQL, Snowflake, AWS EC2, ECS, EFS, Elastic Beanstalk',
    outcome:
      'Delivered reliable automated ingestion and scalable production deployments supporting internal analytics workflows.',
  },
  {
    title: 'ERP Tax Audit',
    context: 'A Cut Above Uniforms, 2024–2025',
    diagram: null,
    problem:
      'A silent bug in the legacy ERP system caused incorrect sales tax calculations over a multi-year period without surfacing in standard reports.',
    approach:
      'Wrote Python auditing scripts to cross-check historical ERP transaction records against expected tax logic, isolating the discrepancy across two years of data.',
    stack: 'Python, SQL, ERP transaction exports',
    outcome:
      'Uncovered two years of overpayments and drove the recovery of over $270,000 in overpaid sales tax.',
  },
  {
    title: 'E-Commerce and ERP Automations',
    context: 'A Cut Above Uniforms, 2024–2025',
    diagram: null,
    problem:
      'Sales and marketing reporting required manual pulls across ERP orders and web analytics, and order updates lacked timely customer notifications.',
    approach:
      'Led the redesign of the e-commerce storefront with stronger channel tracking, built automated ETL pipelines combining ERP data, Google Analytics, and Matplotlib, and integrated Acumatica ERP with Klaviyo for real-time order alerts.',
    stack: 'Python, Acumatica ERP, Google Analytics, Klaviyo, Matplotlib',
    outcome:
      'Increased e-commerce conversion rates by 8% and replaced manual reporting and notification steps with automated workflows.',
  },
];

function Work() {
  return (
    <div className="max-w-3xl mx-auto py-4 space-y-10">
      <h1 className="text-2xl font-bold text-gray-900 text-center">Work</h1>

      {CASE_STUDIES.map((study) => (
        <section
          key={study.title}
          className="border border-gray-200 rounded p-6 bg-white text-left space-y-3"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
            <h2 className="text-xl font-semibold text-gray-900">{study.title}</h2>
            <span className="text-sm text-gray-500">{study.context}</span>
          </div>

          {study.diagram}

          <div className="space-y-2 text-gray-700 leading-relaxed">
            <p>
              <strong className="text-gray-900">Problem:</strong> {study.problem}
            </p>
            <p>
              <strong className="text-gray-900">Approach:</strong> {study.approach}
            </p>
            <p>
              <strong className="text-gray-900">Stack:</strong> {study.stack}
            </p>
            <p>
              <strong className="text-gray-900">Outcome:</strong> {study.outcome}
            </p>
          </div>
        </section>
      ))}
    </div>
  );
}

export default Work;
