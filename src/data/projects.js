/**
 * Featured projects — placeholder data.
 * ✅ REPLACE these with your real projects. Image can be a URL or local /public path.
 */
export const PROJECTS = [
  {
    id: 'project-1',
    title: 'InvestClear',
    shortDescription:
      'Turn any company name into a structured INVEST or PASS verdict in seconds.',
    description:
      'A lightweight investment research agent that pulls live financial data and recent news, then uses an LLM to generate a structured report with a decision, confidence score, summary, reasoning, and key evidence.',
    image: '/projects/InvestClear.png',
    tech: ['React', 'Node.js', 'FINHUB', 'Langchain', 'GEMINI', 'API'],
    category: 'AI / ML',
    featured: true,
    github: 'https://github.com/mohanrao06/AI_Investment_Research_Agent',
    live: 'https://innvestclear.vercel.app',
    caseStudy: '#',
  },
  {
    id: 'project-2',
    title: 'ContentCompass',
    shortDescription:
      'An entertainment recommender system that gives personalized movie recommendations using NLP and cosine similarity.',
    description:
      'A Streamlit-based movie recommendation app that uses precomputed similarity matrices and TMDB data to return 8 similar movies with detailed movie pages.',
    image: '/projects/movie-rec.svg',
    tech: ['Python', 'Streamlit', 'Pandas', 'Scikit-learn', 'NLTK'],
    category: 'Data Science',
    featured: true,
    github: 'https://github.com/mohanrao06/ContentCompass',
    live: 'https://github.com/mohanrao06/ContentCompass',
    caseStudy: '#',
  },
  {
    id: 'project-3',
    title: 'AASA MedChem',
    shortDescription:
      'A marketplace for lab supplies with buyer, seller, and admin workflows.',
    description:
      'A Next.js marketplace for lab and chemical supplies with multi-role auth, seller product management, buyer ordering, admin metrics, and unit-aware inventory and pricing.',
    image: '/projects/Medico.png',
    tech: ['Next.js', 'Prisma', 'PostgreSQL', 'TypeScript', 'Tailwind CSS'],
    category: 'Full Stack',
    featured: true,
    github: 'https://github.com/mohanrao06/AASAMedChem',
    live: 'https://aasa-med-chem-gilt.vercel.app',
    caseStudy: '#',
  },
  {
    id: 'project-4',
    title: 'Stayverse',
    shortDescription:
      'A modern booking and listing platform for travel and lodging supplies.',
    description:
      'A full-stack Express app with secure sessions, Cloudinary media uploads, Mapbox geocoding, role-based access, reviews, and owner-only listing management.',
    image: '/projects/Stayversse.png',
    tech: ['Express', 'MongoDB', 'Passport.js', 'Cloudinary', 'Mapbox', 'EJS'],
    category: 'Full Stack',
    featured: false,
    github: 'https://github.com/mohanrao06/Stayverse',
    live: 'https://stayverse-a90y.onrender.com/listings',
    caseStudy: '#',
  },
  {
    id: 'project-5',
    title: 'Spotify Clone',
    shortDescription:
      'A responsive Spotify-inspired UI clone built with HTML and CSS only.',
    description:
      'A frontend-only Spotify Web Player clone that demonstrates layout, responsiveness, and modern styling with a dark theme, sidebar navigation, and a custom music player UI.',
    image: '/projects/Spotify.png',
    tech: ['HTML5', 'CSS3', 'Flexbox', 'Responsive Design', 'Custom Components'],
    category: 'Frontend',
    featured: false,
    github: 'https://github.com/mohanrao06/Spotify-Clone',
    live: 'https://mohanrao06.github.io/Spotify-Clone/',
    caseStudy: '#',
  },
  {
    id: 'project-6',
    title: 'Loan Default Prediction Using Machine Learning',
    shortDescription:
      'An end-to-end ML classification project for predicting loan default risk.',
    description:
      'A machine learning project that analyzes Lending Club loan data, applies preprocessing and SMOTE, benchmarks multiple classifiers, and uses Logistic Regression to predict loan default risk with high recall and ROC-AUC.',
    image: '/projects/issue-tracker.svg',
    tech: ['Python', 'Pandas', 'Scikit-learn', 'SMOTE', 'Machine Learning'],
    category: 'Data Science',
    featured: false,
    github: 'https://github.com/mohanrao06/LoanDefaultPredictor',
    live: 'https://github.com/mohanrao06/LoanDefaultPredictor',
    caseStudy: '#',
  },
  {
    id: 'project-7',
    title: 'Intelligent Movie Insights Dashboard',
    shortDescription:
      'An interactive movie analytics dashboard powered by TMDB, Python, and Power BI.',
    description:
      'An end-to-end data analytics and visualization project that extracts movie data from the TMDB API, processes it with Python and Power Query, and presents insights through an interactive Power BI dashboard.',
    image: '/projects/Movie.png',
    tech: ['Python', 'Power BI', 'Power Query', 'DAX', 'TMDB API', 'SQL'],
    category: 'Data Science',
    featured: false,
    github: 'https://github.com/mohanrao06/Intelligent-Movie-Insights-Dashboard-Power-BI-Python-',
    live: 'https://www.linkedin.com/feed/update/urn:li:activity:7407160113096171520/',
    caseStudy: '#',
  },
    {
      id: 'project-8',
      title: 'Process Visualization Tool',
      shortDescription:
        'A Streamlit app for visualizing CPU scheduling algorithms and live system monitoring.',
      description:
        'A Streamlit-based application that visualizes FCFS, SJF, Priority, and Round Robin scheduling while also showing real-time CPU, memory, and storage monitoring data.',
      image: '/projects/process-visualization-tool.svg',
      tech: ['Python', 'Streamlit', 'CPU Scheduling', 'System Monitoring', 'Gantt Charts'],
      category: 'Data Science',
      featured: false,
      github: 'https://github.com/mohanrao06/process-visualization-tool',
      live: 'https://github.com/mohanrao06/process-visualization-tool',
      caseStudy: '#',
    },
  
  
];

export const PROJECT_CATEGORIES = ['All', 'Full Stack', 'Frontend', 'Backend', 'AI / ML', 'Data Science'];
