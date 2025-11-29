export type User = {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Counselor' | 'Legal Advisor' | 'User';
  avatar: string;
};

export type Resource = {
  id: string;
  category: 'Shelters' | 'Legal Aid' | 'Counseling' | 'Healthcare';
  title: string;
  description: string;
  contact: string;
  imageUrl: string;
  imageHint: string;
};

export type LegalInfo = {
  id: string;
  title: string;
  content: string;
};

export type Message = {
  id: string;
  sender: string;
  subject: string;
  body: string;
  timestamp: string;
  read: boolean;
};

export type Content = {
  id: string;
  title: string;
  type: 'Resource' | 'Legal Info' | 'Article';
  category: string;
  lastUpdated: string;
};
