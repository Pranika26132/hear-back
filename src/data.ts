// Everything in this file is made up: the student, the employers and the numbers.

export interface HiringRecord {
  /** Applications sent in the past year that are at least 30 days old. */
  applicants: number
  /** How many of those got any answer. A "no" counts as an answer. */
  replies: number
  /** Median days from applying to the first answer. Null if too few answers. */
  typicalReplyDays: number | null
  /** Days since the employer last did anything with applications for this job. */
  lastActiveDays: number
}

export interface Job {
  id: string
  company: string
  color: string
  title: string
  location: string
  remote: boolean
  pay: string
  /** Stand-in for the existing ranking: predicted chance the student clicks, 0 to 100. */
  engagement: number
  majors: string[]
  role: string
  skills: string[]
  about: string
  duties: string[]
  hiring: HiringRecord
}

export interface Student {
  name: string
  initials: string
  major: string
  roles: string[]
  skills: string[]
}

export const student: Student = {
  name: 'Rae Lindqvist',
  initials: 'RL',
  major: 'Computer Science',
  roles: ['Software Engineering', 'Data'],
  skills: ['Python', 'React', 'TypeScript', 'SQL', 'Git'],
}

export const jobs: Job[] = [
  {
    id: 'orbiq',
    company: 'Orbiqa Streaming',
    color: '#5b3fd6',
    title: 'Software Engineering Intern',
    location: 'Los Angeles, CA',
    remote: false,
    pay: '$52/hr',
    engagement: 97,
    majors: ['Computer Science'],
    role: 'Software Engineering',
    skills: ['React', 'TypeScript', 'Git'],
    about: 'Work on the player that millions of people press play on every night.',
    duties: ['Ship small features to the web player', 'Write tests alongside a mentor', 'Demo your work at the end of summer'],
    hiring: { applicants: 1840, replies: 129, typicalReplyDays: 41, lastActiveDays: 26 },
  },
  {
    id: 'velmora',
    company: 'Velmora Games',
    color: '#c2410c',
    title: 'Gameplay Engineering Intern',
    location: 'Remote',
    remote: true,
    pay: '$45/hr',
    engagement: 94,
    majors: ['Computer Science'],
    role: 'Software Engineering',
    skills: ['C++', 'Git'],
    about: 'Help build the movement and combat systems for an unannounced title.',
    duties: ['Prototype player abilities', 'Fix bugs found in weekly playtests', 'Pair with designers on game feel'],
    hiring: { applicants: 960, replies: 173, typicalReplyDays: 33, lastActiveDays: 48 },
  },
  {
    id: 'quillhaven',
    company: 'Quillhaven Bank',
    color: '#0f4c81',
    title: 'Technology Summer Analyst',
    location: 'New York, NY',
    remote: false,
    pay: '$48/hr',
    engagement: 90,
    majors: ['Computer Science', 'Finance'],
    role: 'Software Engineering',
    skills: ['Python', 'SQL', 'Java'],
    about: 'A ten-week rotation across the teams that run payments and fraud detection.',
    duties: ['Automate a manual report', 'Rotate through two teams', 'Present to senior engineers'],
    hiring: { applicants: 720, replies: 317, typicalReplyDays: 24, lastActiveDays: 9 },
  },
  {
    id: 'tessaly',
    company: 'Tessaly Robotics',
    color: '#0e7490',
    title: 'Robotics Software Intern',
    location: 'Pittsburgh, PA',
    remote: false,
    pay: '$40/hr',
    engagement: 86,
    majors: ['Computer Science', 'Mechanical Engineering'],
    role: 'Software Engineering',
    skills: ['Python', 'C++', 'Git'],
    about: 'Write the software that helps warehouse robots plan a safe route.',
    duties: ['Improve the path-planning simulator', 'Run tests on real robots', 'Document what you learn'],
    hiring: { applicants: 210, replies: 124, typicalReplyDays: 12, lastActiveDays: 5 },
  },
  {
    id: 'marlowe',
    company: 'Marlowick Media',
    color: '#9d174d',
    title: 'Social Data Intern',
    location: 'Chicago, IL',
    remote: false,
    pay: '$22/hr',
    engagement: 81,
    majors: ['Marketing', 'Communications'],
    role: 'Marketing',
    skills: ['SQL', 'Excel'],
    about: 'Track what audiences share and turn it into weekly insights for editors.',
    duties: ['Build a weekly dashboard', 'Tag posts by topic', 'Share findings with editors'],
    hiring: { applicants: 340, replies: 41, typicalReplyDays: 30, lastActiveDays: 37 },
  },
  {
    id: 'brightfen',
    company: 'Brightfen Health',
    color: '#15803d',
    title: 'Full-Stack Engineering Intern',
    location: 'Remote',
    remote: true,
    pay: '$36/hr',
    engagement: 76,
    majors: ['Computer Science'],
    role: 'Software Engineering',
    skills: ['React', 'TypeScript', 'SQL', 'Git'],
    about: 'Build the scheduling tools that community clinics use every day.',
    duties: ['Own one feature from design to launch', 'Join calls with clinic staff', 'Review code with the team'],
    hiring: { applicants: 148, replies: 128, typicalReplyDays: 6, lastActiveDays: 1 },
  },
  {
    id: 'osprenn',
    company: 'Osprenn County Transit',
    color: '#1d4ed8',
    title: 'Data Analyst Intern',
    location: 'Portland, OR',
    remote: false,
    pay: '$27/hr',
    engagement: 63,
    majors: ['Computer Science', 'Statistics'],
    role: 'Data',
    skills: ['Python', 'SQL'],
    about: 'Use ridership data to help planners decide where buses should run.',
    duties: ['Clean and map ridership data', 'Test one route change with real numbers', 'Write a public summary'],
    hiring: { applicants: 64, replies: 59, typicalReplyDays: 9, lastActiveDays: 3 },
  },
  {
    id: 'kitepaper',
    company: 'Kitepaper Labs',
    color: '#a16207',
    title: 'Founding Engineer Intern',
    location: 'Austin, TX or remote',
    remote: true,
    pay: '$34/hr',
    engagement: 58,
    majors: ['Computer Science'],
    role: 'Software Engineering',
    skills: ['React', 'TypeScript', 'Python'],
    about: 'Join a four-person team making note-taking tools for classrooms.',
    duties: ['Build features teachers ask for', 'Talk to users each week', 'Help choose what comes next'],
    hiring: { applicants: 6, replies: 4, typicalReplyDays: null, lastActiveDays: 2 },
  },
  {
    id: 'dunmere',
    company: 'Dunmere Insurance',
    color: '#475569',
    title: 'IT Support Intern',
    location: 'Columbus, OH',
    remote: false,
    pay: '$21/hr',
    engagement: 49,
    majors: ['Information Systems', 'Computer Science'],
    role: 'IT Support',
    skills: ['Windows', 'SQL'],
    about: 'Keep 600 people working by solving the problems that stop them.',
    duties: ['Answer help desk tickets', 'Set up laptops for new hires', 'Write help articles'],
    hiring: { applicants: 95, replies: 71, typicalReplyDays: 8, lastActiveDays: 4 },
  },
  {
    id: 'solvane',
    company: 'Solvane Energy',
    color: '#b45309',
    title: 'Data Engineering Intern',
    location: 'Denver, CO',
    remote: false,
    pay: '$35/hr',
    engagement: 44,
    majors: ['Computer Science', 'Statistics'],
    role: 'Data',
    skills: ['Python', 'SQL', 'Airflow'],
    about: 'Move readings from thousands of solar panels to the people who need them.',
    duties: ['Build one data pipeline', 'Add checks that catch bad readings', 'Work with the operations team'],
    hiring: { applicants: 118, replies: 80, typicalReplyDays: 11, lastActiveDays: 7 },
  },
]
