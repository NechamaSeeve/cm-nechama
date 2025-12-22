import FullFunnel from "icons/ full-funnel.svg";
import IntegratedLearning from "icons/ integrated-learnings.svg";
import SmartData from "icons/ smart-data.svg";
import Collaborative from "icons/collaborative.svg";
import CompaignGovernance from "icons/campaign-governance.svg";
import SmartCampaigns from "icons/smart campaigns.svg";
import IconFlight from "icons/ICON_MOBILE_Smart_Flight.svg";
import IconLearning from "icons/ICON_MOBILE_Smart_Learning.svg";
import IconStart from "icons/ICON_MOBILE_Smart_Start.svg";
import Icon1 from "icons/StepNumber1.svg";
import Icon2 from "icons/StepNumber2.svg";
import Icon3 from "icons/StepNumber3.svg";
import { HeroSectionProps } from "@/sections/Hero";
import { BoostPerformanceSectionProps } from "@/sections/BoostPerformance";
import { BuildingBlocksSectionProps } from "@/sections/BuildingBlocks";
import { ThreeEasyStepsSectionProps } from "@/sections/ThreeEasySteps";
import { CallToActionSectionProps } from "@/sections/CallToAction";
import { JoinWaitingListFormProps } from "@/collection/forms/JoinWaitingListForm";
import { ThankYouModalProps } from "@/collection/models/ThankYouModal";

// const joinWaitingListForm: JoinWaitingListFormProps = {
//   title: {
//     first: "Join",
//     second: "waiting list for access"
//   },
//   placeholder: {
//     email: "Enter email"
//   },
//   button: {
//     text: "Join"
//   },
//   checkboxes: {
//     items: [
//       {
//         label: {
//           text: 'I agree to the <a href="/privacy-policy" class="underline">privacy policy</a>.'
//         }
//       },
//       {
//         label: {
//           text: "I agree to receive communications from CampaignMeister."
//         }
//       }
//     ]
//   }
// };

// const thankYouModal: ThankYouModalProps = {
//   heading:
//   image: {
//     src: "/ThankYouImage.png",
//     alt: "Thank You Image",
//     width: 150,
//     height: 150
//   }
// };
export interface HomePageProps {
  homePageData: {
    hero: HeroSectionProps;
    boostPerformance: BoostPerformanceSectionProps;
    buildingBlocks: BuildingBlocksSectionProps;
    threeEasySteps: ThreeEasyStepsSectionProps;
    callToAction: CallToActionSectionProps;
    joinWaitingListForm?: JoinWaitingListFormProps;
    thankYouModal?: ThankYouModalProps;
  };
}
const homePageData = {
  hero: {
    heading: {
      primaryText: "The ugly truth: Your campaign data are a mess.",
      secondaryText: "By fixing it, you can improve your campaign performance with over 25%."
    },
    description:
      "Optimising campaigns is hard, especially if you lack trustworthy data. Unfortunately this is the case for more than 65% of the companies.\n\nBoost your performance by fixing your data across all channels, brands and agencies.",
    image: {
      src: "/HeroImage.png",
      alt: "Hero Image",
      width: 740,
      height: 498
    },
    isFormShown: true
    // joinWaitingListForm
    // thankYouModal
  },
  boostPerformance: {
    title: {
      front: "How to",
      middle: "boost your performance",
      end: "with flawless data"
    },
    description: {
      mobile:
        "Optimizing campaigns is hard, especially across all your channels, brands and agencies. Campaign-Meister ensures you and your team have all the insights to boost your campaign performance.",
      desktop: `Optimizing campaigns is hard, especially across all your channels, brands and agencies. Campaign-Meister ensures you and your team have all the insights to boost your campaign performance. \n \n Optimizing campaigns is hard, especially across all your channels, brands and agencies. Campaign-Meister ensures you and your team have all the insights to boost your campaign performance. Optimizing campaigns is hard, especially across all your channels, brands and agencies.`
    },
    image: {
      src: "/Asset_diagramno-text-.png",
      alt: "Boost Performance Image",
      width: 704,
      height: 572
    },

    cards: [
      {
        icon: <IconStart />,
        title: "Smart Start",
        description:
          "Use all your historic data to predict your Campaign Success Probability so you can optimise on it upfront."
      },

      {
        icon: <IconLearning />,
        title: "Smart Learning",
        description:
          "Gain advanced insights by combining campaign attribution, marketing mix modeling and learnings from validated experiments."
      },
      {
        icon: <IconFlight />,
        title: "Smart Flight",
        description:
          "Compare campaign tactics across all channels in real-time and proceed with your best-performing strategies."
      }
    ]
  },

  buildingBlocks: {
    titleDesktop: {
      first: "The ",
      middle: "Building Blocks ",
      end: "of CampaignMeister"
    },
    titleMobile: {
      first: "Why ",
      middle: "use ",
      end: "CampaignMeister ?"
    },
    cards: [
      {
        icon: <SmartCampaigns />,
        title: "Smart Campaigns",
        description:
          "Easily set up structured campaigns with clear goals and objectives. Ensure flawless measurement of all campaign tactics using our automated UTM tags."
      },
      {
        icon: <FullFunnel />,
        title: "Full Funnel Optimization",
        description:
          "Manage all your campaigns across all channels, brands and countries while spanning the full customer journey."
      },
      {
        icon: <IntegratedLearning />,
        title: "Smart Insights ",
        description:
          "We create smart insights by combining campaign attribution, marketing mix modeling and validated experiments to improve your campaign optimisation with over 25%."
      },
      {
        icon: <SmartData />,
        title: "Campaign Governance",
        description:
          "Ensure proper naming conventions across all campaigns, maintain clear definitions of dimensions and metrics and keep track of all changes: what, when and by whom."
      },
      {
        icon: <Collaborative />,
        title: "Collaborative Approach",
        description:
          "We monitor all datasources on matters such as data freshness and schema changes. Our anomaly detection algorithms will warn you ahead of any unexpected trend change."
      },
      {
        icon: <CompaignGovernance />,
        title: "Campaign Governance",
        description:
          "Collaborate with all your agencies across all campaigns, brands and countries. Create campaigns together, share files, chat in real time replacing hundreds Excel sheets."
      }
    ]
  },
  threeEasySteps: {
    title: "You can achieve this in just",
    titleHighlight: "three easy steps",
    steps: [
      {
        image: {
          src: "/ill-step1.png",
          alt: "Step 1",
          width: 194,
          height: 191
        },

        icon: <Icon1 />,
        title: "Organize",
        subtitle: "Set up all your campaigns in one tool replacing hundreds of Excel Sheets",
        description:
          "Create Smart Campaigns with clear goals, objectives and tactics across all brands, channels and agencies. Import all historic campaigns and learn about your performance drivers immediately."
      },
      {
        image: {
          src: "/ill-step2.png",
          alt: "Step 2",
          width: 194,
          height: 191
        },
        icon: <Icon2 />,
        title: "Analyze",
        subtitle: "Use validated data to see performance in customisable dashboards",
        description:
          "We combine all relevant data sources and ensure data quality through automated tests. Be informed upfront to any trend change through our automated anomaly detection."
      },
      {
        image: {
          src: "/ill-step3.png",
          alt: "Step 3",
          width: 194,
          height: 191
        },
        icon: <Icon3 />,
        title: "Optimize",
        subtitle: "Improve your campaign performance with 25% through Smart Insights",
        description:
          "Our Smart Insights Engine will combine historic campaign performance, marketing mix modeling and validated learnings to give you a clear holistic understanding in marketing performance and incrementality."
      }
    ]
  },
  callToAction: {
    title: {
      first: "Start ",
      second: "optimizing ",
      third: "now"
    },
    isFormShown: true,
    image: {
      src: "/data.png",
      alt: "Data Background",
      width: 88.47,
      height: 373.24
    }
    // joinWaitingListForm: joinWaitingListForm
    // thankYouModal: thankYouModal
  }

  // joinWaitingListForm: joinWaitingListForm
  // thankYouModal: thankYouModal
};

export default homePageData;
