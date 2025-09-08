import React from 'react';

interface TimelineItem {
  type: 'education' | 'experience';
  title: string;
  organization: string;
  date: string;
  location?: string;
  description?: string;
  skills?: string[];
}

const educationItems: TimelineItem[] = [
  {
    type: 'education',
    title: 'Software Engineer',
    organization: 'HoneyBook',
    date: 'May 2018 - Jan 2020',
    description: 'Built cross-platform React Native apps with Kotlin Multiplatform; developed Java/Spring Boot backends, OTA pipelines, Fastlane CI/CD, modular SDKs, and optimized k8s for SaaS reliability.',
    skills: ['Java', 'Spring Boot', 'React', 'React Native', 'Redux Toolkit', 'MapBox', 'Android Studio', 'Xcode', 'Kotlin',
      'Gradle', 'CocoaPods', 'Fastlane', 'CodePush', 'Kubernetes', 'SQLite', 'Realm', 'Firebase Realtime DB & Firestore']
  },
  {
    type: 'education',
    title: 'FullStack Developer',
    organization: 'Walmart',
    date: 'Nov 2014 - Jan 2020',
    description: 'Migrated legacy stack to React/Node, improved accessibility (WCAG/ARIA), secured apps with OAuth/JWT/RBAC, built Storybook UI, tested with Jest/Mocha, and optimized AWS search & compliance.',
    skills: ['PHP', 'Laravel', 'Shopify', 'Node.js', 'MySQL', 'RESTful APIs', 'AngularJS', 'React', 'Redux Saga', 'Javascript', 'jquery', 'HTML', 'CSS',
      'Jest', 'Mocha', 'OAuth 2.0', 'JWT', 'Figma', 'Storybook', 'Bootstrap', 'MUI'
    ]
  },
  {
    type: 'education',
    title: 'Bachelor of Computer Science',
    organization: 'Villanova University(VU)',
    date: 'Apr 2010 - Sep 2014',
    description: 'Graduated with honors(3.81/4.00). Specialized in Artificial Intelligence, Cybersecurity, Web Development.',
    skills: ['Software Design', 'AI', 'Cybersecurity', 'Web Development']
  }
];

const experienceItems: TimelineItem[] = [
  {
    type: 'experience',
    title: 'Senior Software Engineer',
    organization: 'Yahoo',
    date: 'Sep 2023 - Present',
    location: 'Central Islip, New York · Hybrid',
    description: 'Built modular fintech services with Rails, React 18, and Python microservices; integrated LLMs on SageMaker with FAISS/RAG for predictions and semantic search; automated infra with Terraform on AWS; and improved observability with Prometheus/Grafana, cutting incident response by 35%.',
    skills: ['Ruby on Rails', 'Hotwire', 'Sidekiq', 'Redis', 'React 18', 'FastAPI', 'Django', 'gRPC', 'RabbitMQ', 'LLM', 'RAG', 'FAISS', 'AWS', 'SageMaker',
      'ECS', 'S3', 'RDS', 'Terraform', 'Docker', 'k8s', 'Prometheus', 'Grafana']
  },
  {
    type: 'experience',
    title: 'Platform Engineer',
    organization: 'CommonStock',
    date: 'Apr 2021 - Jun 2023',
    location: 'San Francisco, CA · Remote',
    description: 'Led Azure cloud migration with Terraform (AKS, API Mgmt, Event Grid) for 100k+ users; built NLP-powered fraud detection, event-driven CQRS backends, and NestJS/GraphQL APIs (50K+ req/min); delivered CI/CD pipelines, full-stack observability, and analytics dashboards with React/Next.',
    skills: ['React 17', 'Next.js 12', 'Typescript', '.NET Core', 'NestJS', 'Nodejs', 'MediatR',
      'Entity Framework Core', 'Azure', 'AKS', 'Azure ML', 'Terraform', 'Azure DevOps', 'Cosmos DB', 'Azure Service Bus', 'Event Grid'
    ]
  },
  {
    type: 'experience',
    title: 'Senior Software Engineer',
    organization: 'Aetna',
    date: 'Feb 2020 - Apr 2021',
    location: 'Atlanta, GA · On-Site',
    description: 'Maintained 99.99% uptime for healthcare portal; modernized Go microservices, built GraphQL APIs, HIPAA-compliant AWS infra, and React/Next dashboards for 20k+ users.',
    skills: ['React', 'Next.js', 'RTK Query', 'Zustand', 'Tailwind CSS', 'PostCSS', 'Go', 'gRPC', 'Protobuf', 'GraphQL', 'kafka', 'PostgreSQL',
      'Redis', 'Docker', 'Datadog', 'Terraform', 'AWS', 'ECS', 'EKS', 'S3', 'RDS', 'SQS'
    ]
  }
];
const TimelineItem: React.FC<{ item: TimelineItem }> = ({ item }) => (
  <div className="mb-8 relative">
    <div className="absolute top-0 left-0 w-2 h-full bg-gray-200 dark:bg-gray-700" />
    <div className="ml-6 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md">
      <div className="absolute left-0 top-4 w-6 h-6 bg-blue-500 rounded-full border-4 border-white dark:border-gray-800" />
      <h3 className="text-lg font-medium text-gray-900 dark:text-white">{item.title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">{item.organization}</p>
      <p className="text-sm text-gray-500 dark:text-gray-500">{item.date}</p>
      {item.location && (
        <p className="text-sm text-gray-500 dark:text-gray-500">{item.location}</p>
      )}
      {item.description && (
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">{item.description}</p>
      )}
      {item.skills && (
        <div className="mt-2 flex flex-wrap gap-2">
          {item.skills.map((skill, index) => (
            <span key={index} className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
              {skill}
            </span>
          ))}
        </div>
      )}
    </div>
  </div>
);

const Timeline: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto p-4 bg-[#F8FAFC] dark:bg-[#151B28] rounded-lg shadow">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-900 dark:text-white">Experience</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          {/* <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Professional Experience</h2> */}
          {experienceItems.map((item, index) => (
            <TimelineItem key={index} item={item} />
          ))}
        </div>
        <div>
          {/* <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Early Career</h2> */}
          {educationItems.map((item, index) => (
            <TimelineItem key={index} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Timeline;