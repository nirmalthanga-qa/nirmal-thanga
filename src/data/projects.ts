export interface ProjectLink {
  href: string;
  label: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
}

export interface Project {
  title: string;
  description: string;
  link?: ProjectLink;
  screenshots?: readonly ProjectScreenshot[];
}

export interface ProjectGroup {
  title: string;
  projects: readonly Project[];
}

export const projectGroups: readonly ProjectGroup[] = [
  {
    title: "Freelance Projects",
    projects: [
      {
        title: "Cloud Kitchen & Child Development Applications",
        description:
          "Delivering end-to-end freelance software engineering, quality assurance, and product development to help businesses ship reliable, scalable applications. Experienced in AI-assisted full-stack development using Next.js, React, Tailwind CSS, and PostgreSQL, alongside strategic product ownership from concept to launch. On the quality front, I specialize in comprehensive test automation with Playwright and TypeScript, ensuring seamless UI workflows, API validation, and rock-solid coverage across critical user journeys.",
      },
    ],
  },
  {
    title: "US Federal Healthcare IT",
    projects: [
      {
        title: "Quality Payment Program",
        description:
          "A CMS program supporting high-quality, value-based healthcare by connecting Medicare clinician payments to performance. It supports quality reporting and participation in value-based payment pathways.",
      },
      {
        title: "Measure Authoring Tool",
        description:
          "A web-based tool used by measure developers to create electronic clinical quality measures (eCQMs). It helps define measure logic and structure for evaluating healthcare quality using electronic data.",
      },
      {
        title: "Medicaid and CHIP",
        description:
          "Medicaid and the Children’s Health Insurance Program (CHIP) provide health coverage to eligible populations. Medicaid serves eligible low-income adults, children, pregnant women, older adults, and people with disabilities, while CHIP extends coverage to eligible children.",
      },
    ],
  },
  {
    title: "Personal projects",
    projects: [
      {
        title: "NextGen QE",
        description:
          "Built NextGen QE, a full-stack Quality Engineering learning platform and live AUT using Next.js, TypeScript, Prisma, and PostgreSQL (pgvector), lessons across 11 tracks, interview Q&As, a Playwright Playground, and Swagger-documented RBAC APIs.",
        link: {
          href: "https://nextgenqe.nirmal-thanga.com",
          label: "Visit NextGen QE ↗",
        },
      },
      {
        title: "SDET Practice Lab",
        description:
          "Pick between Playwright, Cypress, and Selenium to practice automation testing. A hands-on learning platform in development for aspiring and experienced SDETs.",
        link: {
          href: "https://sdetpracticehub.nirmal-thanga.com",
          label: "Visit SDET Practice Lab ↗",
        },
      },
      {
        title: "nook - Android Mobile App",
        description:
          "I built nook — a 100% offline, privacy-first personal Android app designed to keep your entire digital life in one encrypted place, with zero cloud servers or tracking. Why I built it: Most productivity and vault apps split your notes, documents, photos, tasks, and personal trackers across separate cloud services. I wanted a single fast, minimalist mobile app where everything stays strictly on-device.",
        screenshots: [
          {
            src: "/nook-app-banner.png",
            alt: "Three Nook Android app screens showing the home dashboard, encrypted documents, and journal",
          },
        ],
      },
      {
        title: "Professional Portfolio",
        description:
          "My professional portfolio showcasing my quality engineering experience, skills, and development journey.",
      },
    ],
  },
];
