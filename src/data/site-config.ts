export type Image = {
    src: string;
    alt?: string;
    caption?: string;
};

export type Link = {
    text: string;
    href: string;
};

export type Hero = {
    title?: string;
    text?: string;
    image?: Image;
    actions?: Link[];
};

export type SiteConfig = {
    logo?: Image;
    title: string;
    subtitle?: string;
    description: string;
    image?: Image;
    headerNavLinks?: Link[];
    footerNavLinks?: Link[];
    socialLinks?: Link[];
    hero?: Hero;
    postsPerPage?: number;
};

const siteConfig: SiteConfig = {
    title: "Ahmed's Blog",
    subtitle: '',
    description: "Ahmed's Blog: A blog about software development, software architecture and new technologies",
    image: {
        src: '/home-hero.webp',
        alt: 'A dark keyboard with the A, H, M, E and D keys in orange'
    },
    headerNavLinks: [
        {
            text: 'Home',
            href: '/'
        },
        {
            text: 'Blog',
            href: '/blog'
        },
        {
            text: 'Tags',
            href: '/tags'
        }
    ],
    footerNavLinks: [
        {
            text: 'About',
            href: '/about'
        }
    ],
    socialLinks: [
        {
            text: 'Email',
            href: 'mailto:ahmed.ehab5010@gmail.com'
        },
        {
            text: 'LinkedIn',
            href: 'https://www.linkedin.com/in/ahmed-ehab-swe/'
        },
        {
            text: 'Github',
            href: 'https://github.com/ahmed-e-abdulaziz'
        }
    ],
    hero: {
        title: 'A blog about software development, software architecture and new technologies.',
        text: 'I am Ahmed Ehab Abdul-Aziz. I am a Lead Software Engineer with 10 years of experience, mostly in Go, the Spring stack and distributed systems. I have worked in both startups and enterprises and I love exploring new ideas and engaging in conversations around new technologies.',
        image: {
            src: '/home-hero.webp',
            alt: 'A dark keyboard with the A, H, M, E and D keys in orange'
        },
        actions: []
    },
    postsPerPage: 8
};

export default siteConfig;
