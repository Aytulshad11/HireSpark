export const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Marketing Manager",
    company: "TechCorp",
    content: "ResumeAI helped me land my dream job! The AI-generated cover letters were perfectly tailored to each position I applied for.",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150"
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Software Engineer",
    company: "StartupXYZ",
    content: "The resume builder is incredibly intuitive. I went from a basic resume to a professional one in under 30 minutes.",
    avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Product Designer",
    company: "DesignStudio",
    content: "I've tried many resume builders, but ResumeAI stands out with its modern templates and AI-powered suggestions.",
    avatar: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150"
  }
];

export const faqItems = [
  {
    title: "How does the AI-powered resume builder work?",
    content: "Our AI analyzes your input and suggests improvements for content, formatting, and keyword optimization based on industry best practices and current job market trends."
  },
  {
    title: "Can I customize the resume templates?",
    content: "Absolutely! All our templates are fully customizable. You can change colors, fonts, layouts, and add or remove sections to match your preferences."
  },
  {
    title: "Is my data secure?",
    content: "Yes, we take data security seriously. All your information is encrypted and stored securely. We never share your personal data with third parties."
  },
  {
    title: "Can I download my resume in different formats?",
    content: "Yes, you can download your resume as a PDF, Word document, or plain text file. PDF is recommended for most job applications."
  },
  {
    title: "How does the cover letter generator work?",
    content: "Simply upload your resume and paste the job description. Our AI will analyze both and generate a tailored cover letter that highlights relevant experience and skills."
  },
  {
    title: "What's included in the Pro plan?",
    content: "The Pro plan includes unlimited resumes and cover letters, premium templates, advanced AI features, priority support, and the ability to download in multiple formats."
  }
];

export const pricingPlans = [
  {
    id: 'free',
    name: 'Free',
    price: '0',
    period: 'forever',
    description: 'Perfect for getting started',
    features: [
      '1 Resume',
      '3 Cover Letters',
      'Basic Templates',
      'PDF Download',
      'Email Support'
    ],
    cta: 'Get Started',
    popular: false
  },
  {
    id: 'pro-monthly',
    name: 'Pro Monthly',
    price: '12',
    period: 'month',
    description: 'Best for active job seekers',
    features: [
      'Unlimited Resumes',
      'Unlimited Cover Letters',
      'Premium Templates',
      'All File Formats',
      'AI-Powered Suggestions',
      'Priority Support',
      'LinkedIn Optimization'
    ],
    cta: 'Start Free Trial',
    popular: true
  },
  {
    id: 'pro-lifetime',
    name: 'Pro Lifetime',
    price: '97',
    period: 'one-time',
    description: 'Best value for professionals',
    features: [
      'Everything in Pro Monthly',
      'Lifetime Access',
      'Future Updates Included',
      'Premium Support',
      'Career Coaching Resources',
      '30-Day Money Back Guarantee'
    ],
    cta: 'Get Lifetime Access',
    popular: false
  }
];

export const features = [
  {
    icon: '🤖',
    title: 'AI-Powered Writing',
    description: 'Let our advanced AI help you craft compelling resume content and cover letters that stand out to employers.'
  },
  {
    icon: '🎨',
    title: 'Professional Templates',
    description: 'Choose from dozens of beautiful, ATS-friendly templates designed by career experts and loved by recruiters.'
  },
  {
    icon: '⚡',
    title: 'Quick & Easy',
    description: 'Build a professional resume in minutes, not hours. Our intuitive builder guides you through every step.'
  },
  {
    icon: '🎯',
    title: 'ATS Optimization',
    description: 'All our resumes are optimized for Applicant Tracking Systems to ensure they get seen by human recruiters.'
  },
  {
    icon: '📱',
    title: 'Mobile Friendly',
    description: 'Build and edit your resume on any device. Our responsive design works perfectly on mobile and desktop.'
  },
  {
    icon: '🔒',
    title: 'Privacy First',
    description: 'Your data is encrypted and secure. We never share your information with third parties or advertisers.'
  }
];

export const mockDocuments = [
  {
    id: 1,
    title: 'Software Engineer Resume',
    type: 'resume',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-20'
  },
  {
    id: 2,
    title: 'Google Cover Letter',
    type: 'cover-letter',
    createdAt: '2024-01-18',
    updatedAt: '2024-01-18'
  },
  {
    id: 3,
    title: 'Product Manager Resume',
    type: 'resume',
    createdAt: '2024-01-10',
    updatedAt: '2024-01-22'
  }
];