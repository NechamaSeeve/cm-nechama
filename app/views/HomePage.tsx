// import { storyblok } from '@/storyblok/client';
// import { HomePageProps } from '../data/homePageData';
// import { sections, Section } from '../data/homePageSections';
// import React from 'react';

// const HomePage = async ({ ...props }: HomePageProps) => {
//   const { data } = await storyblok.get('cdn/stories/home', { version: 'draft' });

//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   const heroBlock = data.story.content.body.find((b: any) => b.component === 'Hero');
//   console.log('Hero block from Storyblok:', heroBlock);

//   const homePageData = {
//     hero: { ...heroBlock, joinWaitingListForm: {}, thankYouModal: {} },
//     boostPerformance: {
//       title: {
//         front: 'How to',
//         middle: 'boost your performance',
//         end: 'with flawless data',
//       },
//       description: {
//         mobile:
//           'Optimizing campaigns is hard, especially across all your channels, brands and agencies. Campaign-Meister ensures you and your team have all the insights to boost your campaign performance.',
//         desktop: `Optimizing campaigns is hard, especially across all your channels, brands and agencies. Campaign-Meister ensures you and your team have all the insights to boost your campaign performance. \n \n Optimizing campaigns is hard, especially across all your channels, brands and agencies. Campaign-Meister ensures you and your team have all the insights to boost your campaign performance. Optimizing campaigns is hard, especially across all your channels, brands and agencies.`,
//       },
//       image: {
//         src: '/Asset_diagramno-text-.png',
//         alt: 'Boost Performance Image',
//         width: 704,
//         height: 572,
//       },

//       cards: [
//         {
//           icon: React.createElement('IconStart'),
//           title: 'Smart Start',
//           description:
//             'Use all your historic data to predict your Campaign Success Probability so you can optimise on it upfront.',
//         },

//         {
//           icon: React.createElement('IconStart'),
//           title: 'Smart Learning',
//           description:
//             'Gain advanced insights by combining campaign attribution, marketing mix modeling and learnings from validated experiments.',
//         },
//         {
//           icon: React.createElement('IconStart'),
//           title: 'Smart Flight',
//           description:
//             'Compare campaign tactics across all channels in real-time and proceed with your best-performing strategies.',
//         },
//       ],
//     },

//     buildingBlocks: {
//       titleDesktop: {
//         first: 'The ',
//         middle: 'Building Blocks ',
//         end: 'of CampaignMeister',
//       },
//       titleMobile: {
//         first: 'Why ',
//         middle: 'use ',
//         end: 'CampaignMeister ?',
//       },
//       cards: [
//         {
//           icon: React.createElement('IconStart'),
//           title: 'Smart Campaigns',
//           description:
//             'Easily set up structured campaigns with clear goals and objectives. Ensure flawless measurement of all campaign tactics using our automated UTM tags.',
//         },
//         {
//           icon: React.createElement('IconStart'),
//           title: 'Full Funnel Optimization',
//           description:
//             'Manage all your campaigns across all channels, brands and countries while spanning the full customer journey.',
//         },
//         {
//           icon: React.createElement('IconStart'),
//           title: 'Integrated Learnings',
//           description:
//             'We create smart insights by combining campaign attribution, marketing mix modeling and validated experiments to improve your campaign optimisation with over 25%.',
//         },
//         {
//           icon: React.createElement('IconStart'),
//           title: 'Smart Data Management',
//           description:
//             'Ensure proper naming conventions across all campaigns, maintain clear definitions of dimensions and metrics and keep track of all changes: what, when and by whom.',
//         },
//         {
//           icon: React.createElement('IconStart'),
//           title: 'Collaborative Approach',
//           description:
//             'We monitor all datasources on matters such as data freshness and schema changes. Our anomaly detection algorithms will warn you ahead of any unexpected trend change.',
//         },
//         {
//           icon: React.createElement('IconStart'),
//           title: 'Campaign Governance',
//           description:
//             'Collaborate with all your agencies across all campaigns, brands and countries. Create campaigns together, share files, chat in real time replacing hundreds Excel sheets.',
//         },
//       ],
//     },
//     threeEasySteps: {
//       title: 'You can achieve this in just',
//       titleHighlight: 'three easy steps',
//       steps: [
//         {
//           image: {
//             src: '/ill-step1.png',
//             alt: 'Step 1',
//             width: 194,
//             height: 191,
//           },

//           icon: React.createElement('IconStart'),
//           title: 'Organize',
//           subtitle: 'Set up all your campaigns in one tool replacing hundreds of Excel Sheets',
//           description:
//             'Create Smart Campaigns with clear goals, objectives and tactics across all brands, channels and agencies. Import all historic campaigns and learn about your performance drivers immediately.',
//         },
//         {
//           image: {
//             src: '/ill-step2.png',
//             alt: 'Step 2',
//             width: 194,
//             height: 191,
//           },
//           icon: React.createElement('IconStart'),
//           title: 'Analyze',
//           subtitle: 'Use validated data to see performance in customisable dashboards',
//           description:
//             'We combine all relevant data sources and ensure data quality through automated tests. Be informed upfront to any trend change through our automated anomaly detection.',
//         },
//         {
//           image: {
//             src: '/ill-step3.png',
//             alt: 'Step 3',
//             width: 194,
//             height: 191,
//           },
//           icon: React.createElement('IconStart'),
//           title: 'Optimize',
//           subtitle: 'Improve your campaign performance with 25% through Smart Insights',
//           description:
//             'Our Smart Insights Engine will combine historic campaign performance, marketing mix modeling and validated learnings to give you a clear holistic understanding in marketing performance and incrementality.',
//         },
//       ],
//     },
//     callToAction: {
//       title: {
//         first: 'Start ',
//         second: 'optimizing ',
//         third: 'now',
//       },
//       isFormShown: true,
//       image: {
//         src: '/data.png',
//         alt: 'Data Background',
//         width: 88.47,
//         height: 373.24,
//       },
//       joinWaitingListForm: {
//         title: {
//           first: 'Join',
//           second: 'waiting list for access',
//         },
//         placeholder: {
//           email: 'Enter email',
//         },
//         button: {
//           text: 'Join',
//         },
//         checkboxes: {
//           labels: {
//             firstLabel: 'I agree to the ',
//             secondLabel: ' Terms & Conditions ',
//             thirdLabel: ' and the ',
//             fourthLabel: ' Privacy Policy',
//             fifthLabel: 'I want to subscribe to the newsletter',
//           },
//         },
//       },
//       thankYouModal: {
//         heading: {
//           text: 'Thank you',
//           textSecondary: 'for joining ',
//         },
//       },
//     },
//   };

//   return (
//     <main className="bg-tertiary overflow-x-hidden">
//       {sections({ homePageData }).map((section, index) => (
//         <Section key={`section-${index}`} section={section} />
//       ))}
//     </main>
//   );
// };
// export default HomePage;
