import { Project, SkillCategory, ExperienceItem, Certification, Testimonial, BlogPost } from "./types";
import orchidPhoto from "./assetss/image/orchid.jpg";
import richPhoto from "./assetss/image/rich.jpg";

export const PERSONAL_INFO = {
  name: "Abhay S. Toriya",
  title: "Software Test Engineer",
  subtitle: "QA Automation Engineer | Selenium | Java | Cucumber | API Testing",
  headline: "I build reliable, scalable, and high-quality software by combining strong manual testing expertise with powerful automation frameworks.",
  introduction: "Experienced Software Quality Assurance professional specialized in building robust test automation solutions from scratch, as well as executing comprehensive manual exploratory testing. Driven by a passion to construct flawless digital experiences, find edge defects early, and optimize the SDLC through automated sanity, regression, and integration test suites.",
  resumeUrl: "https://drive.google.com/drive/folders/1Id7OtQgzBQcpAxHGpOhRHUhVJ3MnJ-kK", // Placeholder that can trigger a resume download or interactive resume modal
  email: "abhaytoriya.qa@gmail.com",
  phone: "+91 7385302325",
  location: "India",
  github: "https://github.com/Abhay-Tester",
  linkedin: "https://www.linkedin.com/in/abhay-toriya/",
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Manual Testing",
    description: "Solid foundational testing principles ensuring high defect-detection ratios and clean user acceptance gates.",
    skills: [
      { name: "Test Case Design", level: 95, tag: "STLC" },
      { name: "Bug Reporting & Lifecycle", level: 95, tag: "Jira" },
      { name: "Regression Testing", level: 92, tag: "Execution" },
      { name: "Smoke & Sanity Testing", level: 94, tag: "Speed" },
      { name: "Exploratory Testing", level: 88, tag: "Ad-hoc" },
      { name: "Functional & System Testing", level: 92, tag: "Specs" },
      { name: "User Acceptance Testing (UAT)", level: 85, tag: "Delivery" },
      { name: "Requirements Traceability (RTM)", level: 90, tag: "Coverage" },
    ],
  },
  {
    title: "Automation Testing",
    description: "Designing modern, reliable, and reusable test automation scripts that significantly reduce regression cycles.",
    skills: [
      { name: "Selenium WebDriver", level: 90, tag: "Core" },
      { name: "Java (OOPs)", level: 85, tag: "Language" },
      { name: "Cucumber BDD", level: 88, tag: "BDD" },
      { name: "TestNG", level: 85, tag: "Testing" },
      { name: "Maven", level: 80, tag: "Build" },
      { name: "Page Object Model (POM)", level: 92, tag: "Design" },
      { name: "Data Driven Testing", level: 88, tag: "Data" },
      { name: "Hybrid Automation Frameworks", level: 85, tag: "Architecture" },
    ],
  },
  {
    title: "API Testing",
    description: "Validating backend service layer reliability, contract matching, and fast data transaction integration.",
    skills: [
      { name: "Postman", level: 90, tag: "Tool" },
      { name: "REST API Validation", level: 88, tag: "Integration" },
      { name: "JSON Parsing & Assertion", level: 85, tag: "Data" },
      { name: "HTTP Methods & Statuses", level: 92, tag: "Core" },
    ],
  },
  {
    title: "Tools & Ecosystem",
    description: "Industry-standard utilities utilized daily for defect lifecycle tracking, versioning, and environment checks.",
    skills: [
      { name: "Jira", level: 90, tag: "Agile" },
      { name: "Git & GitHub", level: 85, tag: "Version Control" },
      { name: "Chrome DevTools", level: 88, tag: "Debugging" },
      { name: "VS Code & Eclipse", level: 82, tag: "IDEs" },
    ],
  },
  {
    title: "Databases",
    description: "Constructing SQL queries to execute direct database state validations and end-to-end data integrity checks.",
    skills: [
      { name: "SQL", level: 80, tag: "Querying" },
      { name: "MySQL", level: 78, tag: "Relational" },
    ],
  },
  {
    title: "Methodologies & Standards",
    description: "Working inside fast-paced cross-functional Scrum teams to ensure continuous product alignment.",
    skills: [
      { name: "Agile & Scrum", level: 92, tag: "Workflow" },
      { name: "SDLC", level: 90, tag: "Software Lifecycle" },
      { name: "STLC", level: 94, tag: "Testing Lifecycle" },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
  id: "property-management-saas",
  title: "Property Management SaaS Web Application",
  category: "manual",
  description: "A SaaS-based property management platform that enables multiple brokers to create, manage, and maintain properties, tenants, and business workflows.",
  technologies: ["Manual Testing", "Functional Testing", "Regression Testing", "Smoke Testing", "API Testing", "Jira", "Agile"],
  githubUrl: "https://github.com",
  liveDemoUrl: "#",
  challenges: "Testing complex workflows involving multiple brokers, property management, user roles, permissions, and ensuring data consistency across the application.",
  solution: "Created comprehensive test scenarios, executed functional, regression, smoke, and API testing, reported defects in Jira, and collaborated with developers to validate fixes.",
  learnings: "Enhanced expertise in SaaS application testing, multi-role validation, Agile testing practices, and end-to-end business workflow verification.",
  stats: [
    { label: "Project Duration", value: "Apr 2025 - Present" },
    { label: "Application Type", value: "SaaS" },
    { label: "Testing", value: "Manual + API" }
  ]
},
{
  id: "coffee-twist",
  title: "Coffee Twist Dating Application",
  category: "manual",
  description: "An online dating application providing user matching, chat functionality, profile management, and social interactions.",
  technologies: ["Manual Testing", "Functional Testing", "Regression Testing", "API Testing", "Jira"],
  githubUrl: "https://github.com",
  liveDemoUrl: "#",
  challenges: "Testing user registration, matchmaking algorithms, messaging, notifications, and profile management across multiple devices.",
  solution: "Performed functional, regression, UI, and API testing while validating user flows and reporting defects using Jira.",
  learnings: "Improved testing skills for social networking applications, real-time features, and user experience validation.",
  stats: [
    { label: "Project Duration", value: "Jul 2024 - Oct 2024" },
    { label: "Domain", value: "Dating" },
    { label: "Testing", value: "Manual" }
  ]
},
{
  id: "oridoz-ai",
  title: "Oridoz AI",
  category: "manual",
  description: "An AI-powered Student-Teacher Management application designed to streamline academic activities and communication.",
  technologies: ["Manual Testing", "API Testing", "Regression Testing", "Jira"],
  githubUrl: "https://github.com",
  liveDemoUrl: "#",
  challenges: "Validating AI-driven workflows, student-teacher interactions, permissions, and academic data accuracy.",
  solution: "Executed functional, regression, and API testing while ensuring smooth operation of AI-powered features.",
  learnings: "Gained experience testing AI-integrated educational platforms and complex user workflows.",
  stats: [
    { label: "Project Duration", value: "May 2024 - Sep 2024" },
    { label: "Domain", value: "AI Education" },
    { label: "Testing", value: "Manual + API" }
  ]
},
{
  id: "rankeval",
  title: "RankEval",
  category: "manual",
  description: "A US Military task and daily narrative management application used for secure workflow and operational tracking.",
  technologies: ["Manual Testing", "Regression Testing", "API Testing", "SQL", "Jira"],
  githubUrl: "https://github.com",
  liveDemoUrl: "#",
  challenges: "Testing secure military workflows, role-based access, task management, and reporting modules.",
  solution: "Performed end-to-end testing, API validation, database verification, and defect management throughout Agile sprints.",
  learnings: "Strengthened enterprise application testing, security validation, and requirement traceability skills.",
  stats: [
    { label: "Project Duration", value: "Feb 2024 - Apr 2025" },
    { label: "Domain", value: "Military" },
    { label: "Testing", value: "Manual + API" }
  ]
}
];

export const EXPERIENCE: ExperienceItem[] = [
  {
  id: "exp-1",
  company: "Ictect Technology",
  role: "Test Engineer",
  period: "Oct 2025 - Present",
  location: "India",
  responsibilities: [
    "Performed QA testing for a Microsoft Word desktop plugin focused on XML-based document processing and publishing workflows.",
    "Validated XML import/export functionality, document tagging structure, and Microsoft Word integration.",
    "Executed functional, regression, smoke, and UAT testing across multiple releases.",
    "Created and executed detailed test cases, reported defects using Azure DevOps, and collaborated closely with developers.",
    "Performed SQL validation and Agile testing to ensure application quality and reliability."
  ],
  achievements: [
    "Improved document processing quality through comprehensive XML validation.",
    "Detected and reported critical defects before production releases.",
    "Contributed to stable software releases by executing complete regression test cycles."
  ],
  technologies: [
    "Manual Testing",
    "Azure DevOps",
    "SQL",
    "XML",
    "Agile Testing",
    "Bug Reporting",
    "Test Case Design",
    "Microsoft Word Plugin Testing"
  ]
},
{
  id: "exp-2",
  company: "HackerKernel",
  role: "QA Analyst",
  period: "Nov 2022 - Oct 2025",
  location: "India",
  responsibilities: [
    "Performed Manual, Functional, Regression, Smoke, Sanity, UAT, API, and Cross-browser testing for multiple web applications.",
    "Prepared and executed test cases, test scenarios, and bug reports using Jira.",
    "Collaborated with developers and business analysts in Agile Scrum teams.",
    "Validated application functionality, business requirements, APIs, and databases.",
    "Worked on multiple client projects including Property Management SaaS, RankEval, Fundsheet, Docknet, Mortgage AI, Coffee Twist, Oridoz AI, Castell CRM, Colab Tool, ScoreYourRun, and Loby."
  ],
  achievements: [
    "Successfully delivered QA for 10+ client projects across FinTech, Healthcare, AI, SaaS, CRM, Construction, Sports, and Dating domains.",
    "Improved software quality through comprehensive regression and exploratory testing.",
    "Ensured timely releases by identifying and tracking critical defects throughout the SDLC."
  ],
  technologies: [
    "Manual Testing",
    "API Testing",
    "Regression Testing",
    "Smoke Testing",
    "Functional Testing",
    "UAT",
    "SQL",
    "Jira",
    "Agile",
    "Postman"
  ]
},
{
  id: "exp-3",
  company: "Flying Spark Infotech",
  role: "Manual Tester",
  period: "Apr 2022 - Oct 2022",
  location: "India",
  responsibilities: [
    "Executed manual testing for web applications.",
    "Created and maintained test cases and bug reports.",
    "Performed functional, regression, and smoke testing.",
    "Worked closely with developers to verify bug fixes.",
    "Participated in QA activities throughout the software development lifecycle."
  ],
  achievements: [
    "Delivered quality assurance for multiple software releases.",
    "Improved bug reporting quality through detailed defect documentation.",
    "Supported successful project delivery with thorough testing."
  ],
  technologies: [
    "Manual Testing",
    "Functional Testing",
    "Regression Testing",
    "Smoke Testing",
    "Jira",
    "Excel"
  ]
},
{
  id: "exp-4",
  company: "Infinity Data Technologies",
  role: "Document Verification Executive",
  period: "Oct 2020 - Nov 2021",
  location: "India",
  responsibilities: [
    "Verified US mortgage and home loan documents.",
    "Performed quality checks on financial documentation.",
    "Validated document accuracy and compliance.",
    "Maintained high-quality standards during document verification.",
    "Prepared verification reports and resolved discrepancies."
  ],
  achievements: [
    "Maintained high document verification accuracy.",
    "Supported mortgage processing through detailed quality verification.",
    "Ensured compliance with verification standards."
  ],
  technologies: [
    "Quality Assurance",
    "Document Verification",
    "Mortgage Processing",
    "Data Validation",
    "Microsoft Excel"
  ]
}
];

export const CERTIFICATIONS: Certification[] = [
  {
  id: "cert-software-testing",
  title: "Software Testing and Automation Specialization",
  issuer: "MindScripts Technologies, Pune, Maharashtra",
  date: "2022",
  credentialId: "Available on Certificate",
  verificationUrl: "https://drive.google.com/file/d/17G7G43KCdTD_6x7TU3j0hqShuTex3Fbj/view?usp=drivesdk",
  iconType: "selenium"
},
{
  id: "cert-software-fundamental",
  title: "Software Fundamental",
  issuer: "Great Learning Academy",
  date: "2021",
  credentialId: "",
  verificationUrl: "",
  iconType: "java"
},
{
  id: "cert-mscit",
  title: "MS-CIT",
  issuer: "MKCL",
  date: "2014",
  credentialId: "",
  verificationUrl: "",
  iconType: "agile"
},
{
  id: "cert-tally",
  title: "Tally",
  issuer: "Government of Maharashtra",
  date: "2017",
  credentialId: "",
  verificationUrl: "",
  iconType: "java"
},
{
  id: "cert-typing",
  title: "Typing Certification",
  issuer: "CCG - TBC",
  date: "2020",
  credentialId: "",
  verificationUrl: "",
  iconType: "istqb"
}
];

export const TESTIMONIALS: Testimonial[] = [
  {
  id: "test-1",
  name: "Ouerchfani Ajmi",
  role: "Entrepreneur | Software Engineering, Entrepreneurship",
  company: "Client",
  text: "I had the chance to work with Abhay on a telemedicine platform, and his performance was outstanding. He quickly understood project requirements, handled complex features with ease, ensured smooth integrations, and consistently delivered high-quality work on time. His professionalism, problem-solving skills, and collaborative approach made a significant contribution to the project's success. I highly recommend Abhay to any team looking for a skilled and committed software professional.",
  avatarUrl: orchidPhoto
},
{
  id: "test-2",
  name: "Richard Schober",
  role: "Senior Technical Support Engineer | TS/SCI",
  company: "Client",
  text: "I highly recommend Abhay for software quality assurance. He was instrumental in ensuring our application was thoroughly tested across multiple platforms. His attention to detail is exceptional, and his commitment to delivering a reliable, high-quality product truly stands out. Abhay is meticulous, dependable, and dedicated to excellence in every aspect of testing.",
  avatarUrl: richPhoto
},
{
  id: "test-3",
  name: "Client Feedback",
  role: "Product Owner",
  company: "Confidential Client",
  text: "Abhay consistently demonstrated excellent software testing skills throughout the project. His ability to identify critical defects, validate complex business workflows, and collaborate effectively with developers significantly improved product quality. His structured testing approach and clear bug reports helped ensure smooth and successful releases.",
  avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?fit=facearea&facepad=2&w=256&h=256&q=80"
}
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "selenium-waits",
    title: "Mastering Selenium Waits: Implicit, Explicit, and Fluent Waits Explained",
    excerpt: "Avoid flaky automation tests. Understand why Thread.sleep() is your worst enemy and how to leverage explicit and fluent waits for resilient automation.",
    content: `Flaky tests are the bane of every automation engineer's existence. You run a suite, 3 tests fail, you run them again, they pass. Why does this happen? The answer is almost always timing.

### Why Thread.sleep() is an Anti-Pattern
Using \`Thread.sleep()\` forces the entire thread to pause for a hardcoded duration. This causes two massive issues:
1. If the element loads in 500ms and your sleep is set to 5000ms, you've wasted 4.5 seconds. Multiply this by hundreds of tests, and your regression suite takes hours instead of minutes.
2. If the application lags and loads in 5500ms, your test fails anyway.

### The Correct Way: Explicit Waits
Explicit waits query the DOM dynamically. They pause your code *up to* a maximum limit, but resume immediately once the required condition is met.

\`\`\`java
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
WebElement element = wait.until(ExpectedConditions.elementToBeClickable(By.id("submit-btn")));
element.click();
\`\`\`

By checking condition polling (usually every 500ms), your execution stays fast and handles realistic network and server lags with maximum elegance.`,
    date: "June 15, 2026",
    readTime: "5 min read",
    tags: ["Selenium", "Java", "Best Practices"],
    category: "Automation Framework Design"
  },
  {
    id: "cucumber-bdd-guide",
    title: "How to Design a Sustainable Cucumber BDD Framework with Gherkin",
    excerpt: "BDD is not just for writing test scenarios in English; it's a collaboration tool. Learn how to construct sustainable Gherkin steps and modular step definitions.",
    content: `Behavior-Driven Development (BDD) with Cucumber is exceptionally powerful for bridging the communication gap between business analysts, developers, and QA engineers. However, poorly structured step definitions can quickly ruin a framework.

### Write Reusable, Imperative Steps
Avoid writing ultra-specific steps that can't be reused.
* **Bad**: \`Then I should see the checkout button with green color and active state\`
* **Good**: \`Then the "Checkout" button should be visible and enabled\`

### Leverage Scenario Outline for Data-Driven Coverage
Instead of copy-pasting scenarios, leverage Cucumber's \`Scenario Outline\` to inject different data vectors into a single Gherkin outline.

\`\`\`gherkin
Scenario Outline: User login validation with multiple parameters
  Given the user is on the login screen
  When the user enters username "<username>" and password "<password>"
  And clicks the submit button
  Then the system displays the message "<result>"

  Examples:
    | username | password  | result              |
    | abhay_s  | pass123   | Welcome, Abhay      |
    | invalid  | pass123   | Invalid Credentials |
    | abhay_s  | wrongpass | Invalid Credentials |
\`\`\`

This separates test data from step structures, simplifying maintenance and framework scalability.`,
    date: "May 28, 2026",
    readTime: "7 min read",
    tags: ["Cucumber", "BDD", "Agile"],
    category: "BDD Methodology"
  },
  {
    id: "api-postman-assertions",
    title: "Automating API Validation: Advanced Assertions in Postman",
    excerpt: "API testing is faster than UI automation. Elevate your API validation checks by learning how to automate Postman schema matching, pre-request dynamic tokens, and Newman runners.",
    content: `API tests run in fractions of a second. This makes them highly effective for rapid CI/CD health checks. While manual testing on Postman is convenient, true power comes from scripting automated assertions.

### Writing Dynamic Tests
In Postman, you can write JavaScript scripts in the "Tests" tab that run instantly as soon as a response arrives.

\`\`\`javascript
// Validate status code
pm.test("Status code is 200 OK", function () {
    pm.response.to.have.status(200);
});

// Parse response JSON and check keys
pm.test("Response body matches user format", function () {
    const jsonData = pm.response.json();
    pm.expect(jsonData.id).to.be.a("string");
    pm.expect(jsonData.email).to.equal("abhaytoriya23@gmail.com");
    pm.expect(jsonData.roles).to.be.an("array").that.includes("QA_ENGINEER");
});
\`\`\`

### Automating JSON Schema Contracts
To ensure future backend updates don't break downstream client operations, check your API response bodies against a rigid JSON Schema:

\`\`\`javascript
const schema = {
    "type": "object",
    "required": ["id", "username", "status"],
    "properties": {
        "id": { "type": "string" },
        "username": { "type": "string" },
        "status": { "type": "string", "enum": ["ACTIVE", "PENDING"] }
    }
};

pm.test("API contract matches schema", function() {
    pm.response.to.have.jsonSchema(schema);
});
\`\`\`

This guarantees perfect contract alignment before code ever touches production environments.`,
    date: "April 12, 2026",
    readTime: "6 min read",
    tags: ["Postman", "API Testing", "JSON"],
    category: "API Testing"
  }
];
