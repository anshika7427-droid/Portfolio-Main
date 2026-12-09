export interface EducationEntry {
  degree: string;
  institution: string;
  shortName: string;
  period: string;
  cgpa: string;
  secondaryDetails: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  focus: string;
}

export interface AchievementItem {
  metric: string;
  title: string;
  description: string;
}

export interface ProfileData {
  name: string;
  role: string;
  tagline: string;
  status: string;
  email: string;
  phone: string;
  links: {
    github: string;
    linkedin: string;
    resume: string;
  };
  education: EducationEntry;
  certifications: CertificationItem[];
  achievements: AchievementItem[];
}

export const PROFILE: ProfileData = {
  name: 'Anshika',
  role: 'Software Development Engineer | Backend & Full-Stack Developer',
  tagline:
    'Building reliable backend systems, RESTful APIs, explainable ML pipelines, and multi-agent AI platforms.',
  status: 'Seeking Software Development Engineer (SDE) Internship',
  email: 'anshika7427@gmail.com',
  phone: '+91 9811964001',
  links: {
    github: 'https://github.com/',
    linkedin: 'https://linkedin.com/',
    resume: '/Anshika_Resume.pdf',
  },
  education: {
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'Pranveer Singh Institute of Technology (PSIT)',
    shortName: 'PSIT',
    period: '2024–2028',
    cgpa: '8.42/10',
    secondaryDetails: ['Class XII CBSE: 75.4%', 'Class X CBSE: 87.6%'],
  },
  certifications: [
    {
      title: 'AWS Planning a Generative AI Project',
      issuer: 'Amazon Web Services (AWS)',
      focus: 'Production architecture, scope definition & lifecycle planning for GenAI systems',
    },
    {
      title: 'AWS Introduction to Generative AI – Art of the Possible',
      issuer: 'Amazon Web Services (AWS)',
      focus: 'Foundation models, enterprise use cases & applied AI integration',
    },
  ],
  achievements: [
    {
      metric: '150+',
      title: 'DSA Problems Solved on LeetCode',
      description:
        'Consistent daily problem-solving streak across data structures, algorithms, and complexity optimization.',
    },
    {
      metric: 'Selected',
      title: 'Google Solution Challenge (SETU Backend)',
      description:
        'Selected for the Google Solution Challenge for co-developing the scalable SETU disaster relief backend.',
    },
  ],
};
