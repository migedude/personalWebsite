export const experiences = [
  {
    category: "Research",
    organization:
      "ECOLE Lab, San Francisco State University · Aug 2026 – Present",
    title: "What happens to numbers when you simplify with AI?",
    summary:
      "Investigated how large language models and human editors differ in preserving quantitative information during text simplification for elementary school readers.",
    details:
      "Developed a regular expression-based extraction pipeline to identify numerical expressions, percentages, fractions, and linguistic modifiers across the Newsela corpus. Validated automated extraction against manually annotated reference data and analyzed how human editors and GPT-4o preserve numerical precision. Preliminary findings across 10 articles identified 245 quantitative expressions in the original texts, compared with 141 in human adaptations and 89 in GPT-4o adaptations.",
    logo: "sfsu.png",
  },
  {
    category: "Engineering",
    organization: "Codebase × UCSF · Fall 2026",
    title: "ORIQ — AI-Powered Surgical Documentation",
    summary:
      "Co-led the development of an iOS application for UCSF’s LIN Lab that captures surgical audio, generates timestamped transcripts, and produces AI-assisted procedural note drafts.",
    details:
      "Co-managed five developers across mobile and backend engineering, overseeing technical specifications, architecture decisions, and code reviews. The platform integrates Amazon Cognito, S3, Transcribe, and Bedrock to support authenticated recording, automated transcription, and specialty-specific surgical note generation. Validated recording reliability through 18 hours of iPhone testing and 463 application and backend tests.",
    logo: "ucsf.svg",
  },
  {
    category: "Engineering",
    organization: "Amazon Leo · Software Engineer Intern · Summer 2026",
    title: "Building Observability Infrastructure for Amazon Leo",
    summary:
      "Developed monitoring infrastructure and an AI-powered incident investigation agent to improve the reliability and operational visibility of Amazon Leo’s Enterprise SDK.",
    details:
      "Engineered a centralized observability dashboard processing over three million gateway log records to monitor API usage, error rates, and SDK version adoption across customer accounts. Consolidated 20+ manual CloudWatch and Athena queries across three AWS accounts and regions into a dashboard loading in under two seconds. Developed an AI-powered alarm triage agent that identifies failing infrastructure layers, traces failures to the responsible service and source code, and checks for existing incidents before drafting new tickets.",
    logo: "leo.svg",
  },
  {
    category: "Engineering",
    organization: "Codebase × Google · Jan – May 2026",
    title: "Google AlloyDB Developer Experience Study",
    summary:
      "Partnered with Google to evaluate the end-to-end developer experience of building and deploying generative AI applications on Google Cloud.",
    details:
      "Developed and deployed a full-stack application using React, TypeScript, Google AI Studio, Cloud Run, and AlloyDB. Investigated networking constraints, authentication workflows, and database connectivity issues involving the AlloyDB Auth Proxy and VPC isolation. Documented technical friction, filed issues in Google’s source repositories, and presented recommendations to Google engineers for improving documentation and local development workflows.",
    logo: "google.svg",
  },
  {
    category: "Research",
    organization: "UC Berkeley · Aug 2025 – Jan 2026",
    title:
      "Applied LLMs For Edtech: Building An AI Support Agent For Coursewise",
    summary:
      "Investigated the application of large language models in academic advising through retrieval-augmented generation.",
    details:
      "At Berkeley’s Computational Approaches to Human Learning Lab, I built a reproducible pipeline to redact personal information, clean email threads and label question–answer pairs. The chatbot retrieves similar questions and uses those examples to generate answers. I built a chat interface so the team could evaluate responses before integration.",
    logo: "bse.png",
    poster: "/coursewise.pdf",
    symposium: "https://datadisco.cdss.berkeley.edu/f25symposium/",
  },
  {
    category: "Engineering",
    organization: "Amazon Leo · Software Engineer Intern · Summer 2025",
    title: "Designing a scalable query architecture for Amazon Leo",
    summary:
      "I built a natural language-to-SQL pipeline that enabled engineers to query and analyze millions of satellite telemetry records using everyday language.",
    details:
      "I developed a full-stack query platform using Amazon Bedrock, Athena, Glue, and S3 to translate natural language into SQL and automate large-scale data retrieval. The platform reduced manual investigative workflows from 48–72 hours to 5–10 minutes. I also built interactive dashboards in React and TypeScript to visualize satellite telemetry and network coverage.",
    logo: "leo.svg",
  },
];
