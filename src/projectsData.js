
import marthireImage from './images/marthire.png';
export const projectExamples = [
  {
    number: '02',
    slug: 'recruitment-and-hr-platform',
    title: 'MartHire',
    sector: 'African businesses and international organizations',
    summary: 'One platform to manage recruitment across African businesses and international organizations — replacing fragmented spreadsheets, email threads, and manual follow-ups with one organized workspace.',
    context: 'MartHire centralizes applicant tracking, structured shortlisting, hiring-team collaboration, and recruitment oversight in a single platform. It covers the full hiring lifecycle from vacancy planning and workflow definition through application management, screening, interview coordination, and candidate progression (Submitted → Shortlisted → Interview → Hired/Rejected).',
    features: [
      'Centralized applicant tracking',
      'Structured shortlisting workflows',
      'Hiring-team collaboration tools',
      'Recruitment oversight dashboard',
      'Vacancy planning & workflow definition',
      'Application receive & organization',
      'Screening and shortlisting with visible candidate stages',
      'Interview coordination & tracking',
      'Candidate pipeline: Submitted → Shortlisted → Interview → Hired/Rejected',
      'Country-flag filtering for international roles',
    ],
    
    serviceAreas: ['Custom software development', 'Business automation', 'Database solutions'],
    image: marthireImage,
    imageAlt: 'MartHire recruitment platform dashboard showing candidate pipeline and vacancy management',
  },
];

export function findProjectExample(slug) {
  return projectExamples.find((project) => project.slug === slug);
}
