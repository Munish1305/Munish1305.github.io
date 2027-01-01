export const numbers = [
  { label: 'Projects worked on', value: 18 },
  { label: 'Built from scratch', value: 8 },
  { label: 'Workflows automated', value: 37 },
];

// Client names must never appear here (NDA)
export const projects = [
  {
    art: 'editor',
    title: 'Manufacturing brand website',
    text: 'A brand website for a manufacturing company. As back-end developer, I built independent custom Gutenberg blocks that match the Figma design and the client’s requirements, with a focus on performance and responsive layouts.',
    tags: 'Gutenberg, PHP, React',
  },
  {
    art: 'filter',
    title: 'Property services website',
    text: 'A website for a property advisory business, with landing sections designed to turn visitors into enquiries. I worked on the front end and back end from Figma, and wrote the custom search and filter features.',
    tags: 'Gutenberg, PHP',
  },
  {
    art: 'portal',
    title: 'Industry information portal',
    text: 'A content portal for a specialist industry. I worked on the front end and back end, building dynamic templates with ACF and Elementor, plus custom-coded search and filtering to help visitors find information.',
    tags: 'Elementor, ACF, PHP',
  },
  {
    art: 'curve',
    title: 'Infrastructure company website',
    text: 'A corporate website for an infrastructure business. I built responsive WordPress pages from Figma and developed GSAP animations to match the motion in the design.',
    tags: 'Elementor, GSAP, PHP',
  },
  {
    art: 'shop',
    title: 'E-commerce store',
    text: 'An online store built on WooCommerce. I handled the back-end work: store setup, payment gateway integration, shipping, and the email marketing integration.',
    tags: 'WooCommerce, payment gateway',
  },
];

export const skills = [
  { label: 'Core WordPress', items: ['Gutenberg custom blocks (React)', 'Block patterns', 'theme.json', 'Block themes', 'Custom themes', 'Custom plugins', 'Custom post types', 'ACF', 'WooCommerce', 'WP-CLI'] },
  {
    label: 'Page builders',
    links: [
      { label: 'Gutenberg', href: 'https://wordpress.org/gutenberg/' },
      { label: 'Elementor', href: 'https://elementor.com/' },
      { label: 'Divi', href: 'https://www.elegantthemes.com/gallery/divi/' },
      { label: 'Nectar Blocks', href: 'https://nectarblocks.com/' },
      { label: 'WPBakery', href: 'https://wpbakery.com/' },
      { label: 'Beaver Builder', href: 'https://www.wpbeaverbuilder.com/' },
      { label: 'Bricks', href: 'https://bricksbuilder.io/' },
      { label: 'Oxygen', href: 'https://oxygenbuilder.com/' },
    ],
  },
  { label: 'WordPress APIs', items: ['WP-Cron', 'Action Scheduler', 'Heartbeat API', 'Transients API', '$wpdb'] },
  { label: 'Front end', items: ['JavaScript', 'React.js', 'GSAP', 'jQuery', 'HTML5', 'CSS3', 'SCSS', 'Tailwind CSS', 'Bootstrap', 'Responsive design'] },
  { label: 'Back end', items: ['PHP', 'JavaScript', 'REST APIs', 'MySQL', 'SQL Server', 'SQLite', 'Payment gateway integration'] },
  { label: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Cursor', 'LocalWP', 'Chrome DevTools', 'Node.js', 'npm', 'Postman', 'Figma', 'Omnisend'] },
  { label: 'AI tools', items: ['Claude', 'Claude Code', 'ChatGPT', 'Codex', 'Gemini', 'NotebookLM'] },
  { label: 'Automation', items: ['n8n', 'Webhooks', 'API integrations', 'AI steps', 'Error handling'] },
];

export const certificatesUrl = 'https://www.linkedin.com/in/munish-prajapati/details/certifications/';

export const certificates = [
  { title: 'Professional Certification in n8n' },
  { title: 'n8n 101, 102 and 103', note: 'Essentials, API integrations, AI and testing' },
  { title: 'Full MERN Stack Development', note: 'Udemy' },
  { title: 'jQuery for Beginners', note: 'Tutorials Point' },
  { title: 'Introduction to Cyber Security', note: 'SkillUP' },
];

export const newerSkills = [
  { title: 'GSAP animation', note: 'Matching the motion in Figma designs inside WordPress' },
  { title: 'Background tasks in WordPress', note: 'WP-Cron and Action Scheduler' },
  { title: 'Live updates and caching', note: 'Heartbeat API and Transients API' },
  { title: 'Direct database work', note: '$wpdb queries' },
  { title: 'Eight page builders', note: 'From Gutenberg and Elementor to Bricks and Oxygen' },
];

export const roles = [
  {
    title: 'Assistant Software Engineer',
    when: 'Sep 2024 – Present',
    place: '7Span, Ahmedabad',
    map: 'https://www.google.com/maps/search/?api=1&query=7Span%20Ahmedabad',
    about: 'I build and maintain WordPress sites for clients in different industries, usually starting from a Figma design. The work covers both the front end and the back end, from page layouts and custom blocks to search features, online stores and automation.',
    points: [
      'Develop custom WordPress themes and plugins in PHP, turning Figma designs into working client sites.',
      'Build custom Gutenberg blocks and block patterns with React, and manage global styles through theme.json.',
      'Create page sections and dynamic templates with ACF, so clients can update their own content.',
      'Write custom search and filter features for portals and business websites.',
      'Set up WooCommerce stores end to end: payment gateway integration, shipping rules and Omnisend email marketing.',
      'Fix bugs and improve loading speed by optimising images and assets and removing render-blocking scripts.',
      'Work with designers and senior developers through Git and GitHub, take part in code reviews and write project documentation.',
      'Build n8n automation workflows that reduce repetitive manual work for internal teams.',
    ],
    achievement: 'Worked on 18+ projects, 8+ of them built from scratch, and built 37+ n8n workflows.',
    used: 'PHP, WordPress, Gutenberg, React, ACF, Elementor, WooCommerce, GSAP, MySQL, Git, n8n',
  },
  {
    title: 'WordPress Intern',
    when: 'Jan 2024 – Jul 2024',
    place: '7Span, Ahmedabad',
    map: 'https://www.google.com/maps/search/?api=1&query=7Span%20Ahmedabad',
    about: 'This is where I learned how WordPress works, by building parts of live client projects.',
    points: [
      'Built Gutenberg blocks and Elementor layouts for client websites.',
      'Worked with WooCommerce stores and ACF custom fields.',
      'Made responsive pages with PHP, HTML5, CSS, Tailwind CSS and Bootstrap.',
    ],
    achievement: 'Returned to 7Span as a full-time software engineer after the internship.',
    used: 'WordPress, PHP, Gutenberg, Elementor, WooCommerce, ACF, Tailwind CSS, Bootstrap',
  },
  {
    title: 'Placement Coordinator',
    when: 'Mar 2023 – Jan 2025',
    place: 'L.J. University, Ahmedabad',
    map: 'https://www.google.com/maps/search/?api=1&query=LJ%20University%20Ahmedabad',
    about: 'I helped run student placements at the university, a role built on accurate records, planning and clear communication.',
    points: [
      'Managed student placement data and kept it organised.',
      'Coordinated exam schedules and training sessions.',
      'Reported daily to the Placement Director.',
    ],
  },
];

export const education = [
  {
    title: 'Master of Computer Applications',
    school: 'L.J. Institute of Computer Applications (GTU)',
    when: '2022 – 2024 | CPI 8.05/10',
    ranks: [{ rank: 6, note: 'university rank, semester 4' }],
  },
  {
    title: 'Bachelor of Computer Applications',
    school: 'L.J. Institute of Computer Applications (GTU)',
    when: '2019 – 2022 | CPI 8.3/10',
    ranks: [
      { rank: 3, note: 'university rank, semester 1' },
      { rank: 4, note: 'university rank, semesters 3 and 4' },
      { rank: 7, note: 'university rank, semester 6' },
    ],
  },
];
