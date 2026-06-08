// Navigation — href keys align with React Router routes
// key field maps to tx.nav[key] for bilingual labels

export const mainNav = [
  { label: 'Home',          href: '/',             key: 'home'          },
  { label: 'Volunteer',     href: '/volunteer',    key: 'volunteer'     },
  { label: 'Opportunities', href: '/opportunities',key: 'opportunities' },
  { label: 'Donate',        href: '/donate',       key: 'donate'        },
  { label: 'Organizations', href: '/organizations',key: 'organizations' },
  { label: 'Guatemala',     href: '/guatemala',    key: 'guatemala'     },
  { label: 'Impact',        href: '/impact',       key: 'impact'        },
  { label: 'About',         href: '/about',        key: 'about'         },
  { label: 'Contact',       href: '/contact',      key: 'contact'       },
];

export const footerNav = [
  {
    title: 'About',
    links: [
      { label: 'Mission & Vision',       href: '/about'   },
      { label: 'Our History',            href: '/about'   },
      { label: 'Leadership',             href: '/about'   },
      { label: 'Financial Transparency', href: '/about'   },
      { label: 'Contact Us',             href: '/contact' },
    ],
  },
  {
    title: 'Get Involved',
    links: [
      { label: 'Volunteer',          href: '/volunteer'     },
      { label: 'Donate',             href: '/donate'        },
      { label: 'Post Opportunity',   href: '/organizations' },
      { label: 'Partner With Us',    href: '/organizations' },
      { label: 'Donate Supplies',    href: '/donate'        },
    ],
  },
  {
    title: 'Programs',
    links: [
      { label: 'Medical Missions',   href: '/opportunities' },
      { label: 'Dental Outreach',    href: '/opportunities' },
      { label: 'Guatemala',          href: '/guatemala'     },
      { label: 'Public Health',      href: '/opportunities' },
      { label: 'Patient Assistance', href: '/contact'       },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'FAQs',               href: '/about'         },
      { label: 'Volunteer Guide',    href: '/volunteer'     },
      { label: 'Organization Guide', href: '/organizations' },
      { label: 'Annual Reports',     href: '/impact'        },
      { label: 'Privacy Policy',     href: '/about'         },
    ],
  },
];
