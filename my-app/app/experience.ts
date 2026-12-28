export const experiences = [
  {
    category: "Research",
    organization:
      "ECOLE Lab, San Francisco State University · Aug 2026 – Present",
    title: "What happens to numbers when you simplify with AI?",
    summary:
      "I compare texts rewritten by educators and large language models to see whether they preserve quantitative facts for young readers.",
    details:
      "Changing “nearly 100” to “100” keeps the numeral but removes the uncertainty. I match each claim in the original article to its rewritten versions and track changes to both the quantity and the words that qualify it.",
    logo: "sfsu.png",
  },
  {
    category: "Engineering",
    organization: "Codebase × UCSF · Fall 2026",
    title: "QRIQ research recording app",
    summary:
      "I led six student engineers building a recording app for UCSF’s LIN Lab.",
    details:
      "I coordinated frontend and backend work, reviewed pull requests and worked with the lab to define what should happen if a researcher’s sign-in expires during a recording.",
    logo: "ucsf.svg",
  },
  {
    category: "Engineering",
    organization: "Amazon Leo · Software Engineer Intern · Summer 2026",
    title: "Enterprise SDK monitoring and alarm triage",
    summary:
      "I replaced 20+ manual queries with a dashboard that shows the health and usage of 100+ APIs in under two seconds.",
    details:
      "I built the SDK’s first monitoring dashboard using CloudWatch, Athena and more than three million gateway log entries. Engineers can compare traffic, errors and SDK adoption by customer and operation. I also shipped an agent that traces alarms to the responsible service and code, then checks for existing tickets before drafting a new one.",
    logo: "leo.svg",
  },
  {
    category: "Engineering",
    organization: "Codebase × Google · Jan – May 2026",
    title: "Evaluating Google’s AI developer tools",
    summary:
      "I built a full-stack application with AI Studio, AlloyDB and Cloud Run to test how the tools work together.",
    details:
      "Through UC Berkeley’s Codebase client project, I documented issues in Google’s source repositories and demonstrated the application to engineers on the AI Studio and AlloyDB teams.",
    logo: "google.svg",
  },
  {
    category: "Research",
    organization: "UC Berkeley · Aug 2025 – Jan 2026",
    title:
      "Applied LLMs For Edtech: Building An AI Support Agent For Coursewise",
    summary:
      "I turned support emails into a searchable knowledge base and built a chatbot prototype that cites the sources behind its answers.",
    details:
      "At Berkeley’s Computational Approaches to Human Learning Lab, I built a reproducible pipeline to redact personal information, clean email threads and label question–answer pairs. The chatbot retrieves similar questions and uses those examples to generate answers. I built a chat interface so the team could evaluate responses before integration.",
    logo: "bse.png",
    poster: "/coursewise.pdf",
    symposium: "https://datadisco.cdss.berkeley.edu/f25symposium/",
  },
  {
    category: "Engineering",
    organization: "Amazon Leo · Software Engineer Intern · Summer 2025",
    title: "Automating data retention requests",
    summary:
      "I built a system that cut the time to fulfill a data request from 48–72 hours to 5–10 minutes.",
    details:
      "I connected Athena, Glue and S3 so users could run queries across AWS accounts, monitor progress in real time and securely retrieve results. I also used Amazon Bedrock to translate natural language requests into SQL.",
    logo: "leo.svg",
  },
];
