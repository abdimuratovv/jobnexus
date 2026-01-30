import { Job, JobType, Application, Notification } from './types';

export const MOCK_JOBS: Job[] = [
  {
    id: '1',
    title: 'Senior React Engineer',
    companyId: 'c1',
    companyName: 'TechNova',
    companyLogo: 'https://picsum.photos/id/1/200/200',
    location: 'San Francisco, CA',
    type: JobType.FULL_TIME,
    salaryRange: '$140k - $180k',
    postedAt: '2 days ago',
    tags: ['React', 'TypeScript', 'Tailwind'],
    description: 'We are looking for a Senior React Engineer to lead our frontend team. You will be responsible for architecting scalable UI components and ensuring high performance.',
    requirements: ['5+ years of experience', 'Deep understanding of React 18', 'Experience with large-scale apps']
  },
  {
    id: '2',
    title: 'Product Designer',
    companyId: 'c2',
    companyName: 'CreativeStudio',
    companyLogo: 'https://picsum.photos/id/2/200/200',
    location: 'Remote',
    type: JobType.REMOTE,
    salaryRange: '$90k - $120k',
    postedAt: '4 hours ago',
    tags: ['Figma', 'UI/UX', 'Prototyping'],
    description: 'Join our award-winning design team. You will craft beautiful user interfaces and seamless experiences for global clients.',
    requirements: ['Portfolio required', 'Expert in Figma', 'Strong communication skills']
  },
  {
    id: '3',
    title: 'Backend Developer (Go)',
    companyId: 'c3',
    companyName: 'StreamLine',
    companyLogo: 'https://picsum.photos/id/3/200/200',
    location: 'Austin, TX',
    type: JobType.CONTRACT,
    salaryRange: '$80/hr',
    postedAt: '1 week ago',
    tags: ['Go', 'Microservices', 'AWS'],
    description: 'Help us build robust backend services capable of handling millions of requests per second.',
    requirements: ['Experience with Go', 'Knowledge of Kubernetes', 'Database optimization skills']
  },
  {
    id: '4',
    title: 'Marketing Manager',
    companyId: 'c4',
    companyName: 'GrowthHacker',
    companyLogo: 'https://picsum.photos/id/4/200/200',
    location: 'New York, NY',
    type: JobType.FULL_TIME,
    salaryRange: '$110k - $140k',
    postedAt: '3 days ago',
    tags: ['SEO', 'Content', 'Strategy'],
    description: 'Lead our marketing efforts to new heights. You will oversee content strategy, SEO, and paid acquisition.',
    requirements: ['3+ years in marketing', 'Data-driven mindset', 'Leadership experience']
  },
  {
    id: '5',
    title: 'DevOps Engineer',
    companyId: 'c1',
    companyName: 'TechNova',
    companyLogo: 'https://picsum.photos/id/1/200/200',
    location: 'Remote',
    type: JobType.REMOTE,
    salaryRange: '$130k - $160k',
    postedAt: '1 day ago',
    tags: ['Docker', 'CI/CD', 'Terraform'],
    description: 'Ensure our infrastructure is reliable and scalable. You will manage cloud resources and automate deployment pipelines.',
    requirements: ['AWS certified', 'Strong scripting skills', 'Incident management experience']
  }
];

export const MOCK_APPLICATIONS: Application[] = [
  {
    id: 'a1',
    jobId: '1',
    jobTitle: 'Senior React Engineer',
    companyName: 'TechNova',
    status: 'Interviewing',
    dateApplied: '2023-10-15'
  },
  {
    id: 'a2',
    jobId: '2',
    jobTitle: 'Product Designer',
    companyName: 'CreativeStudio',
    status: 'Applied',
    dateApplied: '2023-10-20'
  },
  {
    id: 'a3',
    jobId: '99',
    jobTitle: 'Data Analyst',
    companyName: 'DataCorp',
    status: 'Rejected',
    dateApplied: '2023-09-01'
  }
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    title: 'Application Viewed',
    message: 'TechNova viewed your application for Senior React Engineer.',
    time: '2 hours ago',
    read: false,
    type: 'info'
  },
  {
    id: 'n2',
    title: 'Interview Scheduled',
    message: 'CreativeStudio has invited you to an interview.',
    time: '1 day ago',
    read: false,
    type: 'success'
  },
  {
    id: 'n3',
    title: 'Job Alert',
    message: 'New jobs matching "Backend Developer" are available.',
    time: '2 days ago',
    read: true,
    type: 'alert'
  },
  {
    id: 'n4',
    title: 'Profile Optimization',
    message: 'Complete your profile to appear in more searches.',
    time: '3 days ago',
    read: true,
    type: 'info'
  }
];

export const CATEGORIES = [
  { name: 'Engineering', count: 420, icon: 'code' },
  { name: 'Design', count: 156, icon: 'pen-tool' },
  { name: 'Marketing', count: 89, icon: 'megaphone' },
  { name: 'Sales', count: 230, icon: 'briefcase' },
  { name: 'Customer Support', count: 112, icon: 'headphones' },
  { name: 'Finance', count: 65, icon: 'dollar-sign' },
];