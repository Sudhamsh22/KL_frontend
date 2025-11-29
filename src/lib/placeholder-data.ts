import type { User, Resource, LegalInfo, Message, Content } from '@/lib/types';

export const users: User[] = [
  { id: '1', name: 'Admin User', email: 'admin@empowerpath.com', role: 'Admin', avatar: '/avatars/01.png' },
  { id: '2', name: 'Carla Rodriguez', email: 'carla.r@empowerpath.com', role: 'Counselor', avatar: '/avatars/02.png' },
  { id: '3', name: 'David Chen', email: 'david.c@empowerpath.com', role: 'Legal Advisor', avatar: '/avatars/03.png' },
  { id: '4', name: 'Maria Garcia', email: 'maria.g@example.com', role: 'User', avatar: '/avatars/04.png' },
  { id: '5', name: 'Jane Smith', email: 'jane.s@example.com', role: 'User', avatar: '/avatars/05.png' },
];

export const resources: Resource[] = [
  {
    id: '1',
    category: 'Shelters',
    title: 'Haven of Hope Shelter',
    description: 'Emergency shelter and support services for women and children. Open 24/7.',
    contact: '1-800-123-4567',
    imageUrl: 'https://picsum.photos/seed/shelter/600/400',
    imageHint: 'safe house'
  },
  {
    id: '2',
    category: 'Legal Aid',
    title: 'Justice for All Legal Clinic',
    description: 'Free legal consultations and representation for survivors of domestic violence.',
    contact: 'legal@justiceforall.org',
    imageUrl: 'https://picsum.photos/seed/legal/600/400',
    imageHint: 'justice law'
  },
  {
    id: '3',
    category: 'Counseling',
    title: 'New Beginnings Counseling Center',
    description' : 'Individual and group therapy sessions to support healing and recovery.',
    contact: 'Book online at newbeginnings.com',
    imageUrl: 'https://picsum.photos/seed/counseling/600/400',
    imageHint: 'therapy session'
  },
  {
    id: '4',
    category: 'Healthcare',
    title: 'Community Health Services',
    description: 'Confidential medical care and health services.',
    contact: '1-888-555-1212',
    imageUrl: 'https://picsum.photos/seed/healthcare/600/400',
    imageHint: 'doctor stethoscope'
  },
    {
    id: '5',
    category: 'Shelters',
    title: 'Safe Harbor',
    description: 'Providing a safe and nurturing environment for individuals and families fleeing domestic abuse.',
    contact: '1-800-SAFE-HBR',
    imageUrl: 'https://picsum.photos/seed/harbor/600/400',
    imageHint: 'calm water'
  },
  {
    id: '6',
    category: 'Legal Aid',
    title 'Pathways Legal',
    description: 'Guiding you through legal processes with compassion and expertise.',
    contact: 'info@pathwayslegal.com',
    imageUrl: 'https://picsum.photos/seed/pathways/600/400',
    imageHint: 'forest path'
  },
];

export const legalInfo: LegalInfo[] = [
  {
    id: '1',
    title: 'Understanding Restraining Orders',
    content: 'A restraining order (also called a “protective order”) is a court order that can protect someone from being physically or sexually abused, threatened, stalked, or harassed. The person getting the restraining order is called the “protected person.” The person the restraining order is against is the “restrained person.” Sometimes, restraining orders include other “protected persons,” like family or household members of the protected person.'
  },
  {
    id: '2',
    title: 'Child Custody and Visitation',
    content: 'When parents separate or divorce, the court may be asked to make orders about the "custody" and "visitation" of the children. Custody is the care, control, and maintenance of a child. Visitation is the plan for how the parents will share time with the children. These orders are typically made to ensure the child has frequent and continuing contact with both parents and to share the rights and responsibilities of raising the children.'
  },
  {
    id: '3',
    title: 'Navigating the Legal System',
    content: 'The legal system can be complex and intimidating. It is highly recommended to seek assistance from a legal professional. Legal aid services can provide free or low-cost advice and representation. They can help you understand your rights, file necessary paperwork, and represent you in court.'
  },
];

export const messages: Message[] = [
    {
        id: '1',
        sender: 'Carla Rodriguez, Counselor',
        subject: 'Checking In',
        body: 'Hi, just wanted to check in and see how you are doing. Remember that you can reach out to our 24/7 hotline at any time. We are here for you.',
        timestamp: '2 days ago',
        read: false,
    },
    {
        id: '2',
        sender: 'David Chen, Legal Advisor',
        subject: 'Your upcoming appointment',
        body: 'This is a reminder about your consultation on Friday at 10 AM. Please bring all relevant documents. Let me know if you need to reschedule.',
        timestamp: '4 days ago',
        read: true,
    },
    {
        id: '3',
        sender: 'EmpowerPath Support',
        subject: 'New Resource Added: Financial Workshop',
        body: 'We have added a new financial literacy workshop to our resource directory. This can be a great step towards financial independence. You can find more details in the resources section.',
        timestamp: '1 week ago',
        read: true,
    }
]

export const contentItems: Content[] = [
  { id: '1', title: 'Haven of Hope Shelter', type: 'Resource', category: 'Shelters', lastUpdated: '2024-05-20' },
  { id: '2', title: 'Understanding Restraining Orders', type: 'Legal Info', category: 'Legal Rights', lastUpdated: '2024-05-18' },
  { id: '3', title: 'Justice for All Legal Clinic', type: 'Resource', category: 'Legal Aid', lastUpdated: '2024-05-15' },
  { id: '4', title: 'The Cycle of Violence', type: 'Article', category: 'Education', lastUpdated: '2024-05-12' },
];

export const progressData = {
  wellBeing: [
    { month: "Jan", score: 65 },
    { month: "Feb", score: 68 },
    { month: "Mar", score: 72 },
    { month: "Apr", score: 70 },
    { month: "May", score: 75 },
    { month: "Jun", score: 80 },
  ],
  sessionAttendance: [
    { name: 'Attended', value: 10, fill: 'var(--color-attended)' },
    { name: 'Missed', value: 2, fill: 'var(--color-missed)' },
  ],
  recommendations: [
    'Continue weekly counseling sessions to build on current progress.',
    'Consider joining a peer support group for additional community and understanding.',
    'Explore financial literacy workshops to build independence.',
    'Practice mindfulness exercises daily to manage stress and anxiety.'
  ]
};