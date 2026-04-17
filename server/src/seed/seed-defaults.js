const bcrypt = require('bcryptjs');

const User = require('../models/user.model');
const Profile = require('../models/profile.model');

async function seedDefaultData() {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@portfolio.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123';
  const adminName = process.env.ADMIN_NAME || 'Portfolio Admin';

  const existingAdmin = await User.findOne({ email: adminEmail.toLowerCase() });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 10);
    await User.create({
      email: adminEmail.toLowerCase(),
      passwordHash,
      name: adminName,
      role: 'admin',
    });
    console.log(`Seeded admin user: ${adminEmail}`);
  }

  const existingProfile = await Profile.findOne();
  if (!existingProfile) {
    await Profile.create({
      name: 'Sajjad Hussain',
      role: 'Senior Software Engineer (Java)',
      summary:
        'Results-driven IT professional with 9+ years of experience in enterprise and e-commerce engineering using Java/J2EE, Spring Boot, and modern architecture patterns.',
      location: 'Dubai, UAE | Nationality: Pakistani',
      email: 'engr.sajad83@gmail.com',
      phone: '+971501342836',
      availability: 'Available for senior engineering and architecture roles',
      resumeUrl: '/resume.pdf',
      socialLinks: [
        { label: 'Email', url: 'mailto:engr.sajad83@gmail.com' },
        { label: 'Phone', url: 'tel:+971501342836' },
        { label: 'LinkedIn', url: 'https://www.linkedin.com/' },
      ],
      experiences: [
        {
          company: 'Precision Industries, Dubai UAE',
          role: 'Senior Software Engineer (Java)',
          duration: '01/2024 - Present',
          highlights: [
            'Working on enterprise resource planning related services and integrations.',
            'Collaborating with cross-functional teams to design and implement scalable solutions.',
          ],
        },
        {
          company: 'Avanza Solutions (Fintech), Karachi Pakistan',
          role: 'Senior Software Engineer',
          duration: '09/2022 - 01/2024',
          highlights: [
            'Implemented custom fintech product features and resolved production issues.',
            'Deployed solutions to clients including Dubai Islamic, JS Bank, Summit Bank, and Meezan Bank.',
          ],
        },
        {
          company: 'Royal Cyber, Karachi Pakistan',
          role: 'Software Engineer (Java)',
          duration: '04/2018 - 08/2022',
          highlights: [
            'Built Sublimation Builder using Angular, TypeScript, and HCL Commerce integration.',
            'Delivered 3D garment customization and JSON/REST-driven feature controls.',
          ],
        },
      ],
      education: [
        {
          institution: 'Mehran University of Engineering and Technology, Jamshoro',
          degree: 'Bachelor of Engineering in Software Engineering (B.E)',
          duration: '01/2009 - 04/2013',
          details: 'Passing Year: 2013 | Division: 1st Division',
        },
      ],
      skills: [
        {
          title: 'Programming and Frameworks',
          skills: [
            'Java/J2EE',
            'Spring Boot',
            'Spring Cloud',
            'JPA',
            'Hibernate',
            'Angular 11',
            'jQuery',
          ],
        },
        {
          title: 'Architecture and Platforms',
          skills: [
            'Microservices',
            'REST APIs',
            'Kafka',
            'IBM WebSphere Commerce',
            'HCL Commerce',
            'iDempiere ERP',
          ],
        },
        {
          title: 'Databases and DevOps',
          skills: [
            'Oracle',
            'DB2',
            'MySQL',
            'SQL Server',
            'MongoDB',
            'Redis',
            'Jenkins',
            'Docker',
            'AWS',
          ],
        },
      ],
      projects: [
        {
          title: 'Under Armour UA - Sublimation Builder',
          description: '3D apparel customization platform integrated with commerce flows.',
          technologies: ['Angular', 'TypeScript', 'HCL Commerce'],
          projectUrl: 'https://example.com/ua-sublimation',
          repositoryUrl: 'https://github.com/example/ua-sublimation',
        },
        {
          title: 'Fintech Stack Modules',
          description: 'Enterprise fintech modules deployed to multiple banking clients.',
          technologies: ['Java', 'Spring', 'Oracle'],
          projectUrl: 'https://example.com/fintech-stack',
          repositoryUrl: 'https://github.com/example/fintech-stack',
        },
      ],
      settings: { darkModeDefault: false },
    });
    console.log('Seeded default profile');
  }
}

module.exports = { seedDefaultData };
