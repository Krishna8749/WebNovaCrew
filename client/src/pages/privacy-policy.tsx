import { LegalPage, P, H3, List, B, type LegalSection } from "@/components/sections/legal/LegalPage";

const SECTIONS: LegalSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    body: (
      <>
        <P>
          Web Nova Crew ("we," "our," or "us") operates the website webnovacrew.com (the "Service"). This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.
        </P>
        <P>
          We use your data to provide and improve the Service. By using the Service, you agree to the collection and use of information in accordance with this policy. Unless otherwise defined in this Privacy Policy, terms used in this Privacy Policy have the same meanings as in our Terms of Service.
        </P>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information We Collect",
    body: (
      <>
        <H3>Personal Data</H3>
        <P>
          While using our Service, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you ("Personal Data"). Personally identifiable information may include, but is not limited to:
        </P>
        <List items={["Email address", "First name and last name", "Phone number", "Address, State, Province, ZIP/Postal code, City", "Cookies and Usage Data"]} />
        <H3>Usage Data</H3>
        <P>
          We may also collect information on how the Service is accessed and used ("Usage Data"). This Usage Data may include information such as your computer's Internet Protocol address (e.g., IP address), browser type, browser version, the pages of our Service that you visit, the time and date of your visit, the time spent on those pages, unique device identifiers, and other diagnostic data.
        </P>
        <H3>Tracking & Cookies Data</H3>
        <P>
          We use cookies and similar tracking technologies to track the activity on our Service and hold certain information. Cookies are files with small amounts of data which may include an anonymous unique identifier. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our Service.
        </P>
      </>
    ),
  },
  {
    id: "how-we-use-your-data",
    title: "How We Use Your Data",
    body: (
      <>
        <P>Web Nova Crew uses the collected data for various purposes:</P>
        <List
          items={[
            "To provide and maintain our Service",
            "To notify you about changes to our Service",
            "To allow you to participate in interactive features of our Service when you choose to do so",
            "To provide customer support",
            "To gather analysis or valuable information so that we can improve our Service",
            "To monitor the usage of our Service",
            "To detect, prevent, and address technical issues",
            "To provide you with news, special offers, and general information about other goods, services, and events which we offer",
          ]}
        />
      </>
    ),
  },
  {
    id: "analytics-and-cookies",
    title: "Analytics & Cookies",
    body: (
      <>
        <H3>Google Analytics</H3>
        <P>
          We use Google Analytics to analyze the use of our website. Google Analytics gathers information about website use by means of cookies. The information gathered relating to our website is used to create reports about the use of our website. Google's privacy policy is available at:{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="font-medium text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
            https://policies.google.com/privacy
          </a>
          .
        </P>
        <H3>Third-Party Cookies</H3>
        <P>
          In addition to our own cookies, we may also use various third-party cookies to report usage statistics of the Service. These third-party services have their own privacy policies addressing how they use such information.
        </P>
      </>
    ),
  },
  {
    id: "data-security",
    title: "Data Security",
    body: (
      <>
        <P>
          The security of your data is important to us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.
        </P>
        <P>
          We implement a variety of security measures to maintain the safety of your personal information when you enter, submit, or access your personal information, including:
        </P>
        <List items={["SSL/TLS encryption for data transmission", "Regular security assessments and updates", "Access controls and authentication measures", "Secure data storage practices"]} />
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your Data Protection Rights",
    body: (
      <>
        <P>Depending on your location, you may have the following data protection rights:</P>
        <List
          items={[
            <><B>Right to Access:</B> You have the right to request copies of your personal data.</>,
            <><B>Right to Rectification:</B> You have the right to request that we correct any information you believe is inaccurate or complete information you believe is incomplete.</>,
            <><B>Right to Erasure:</B> You have the right to request that we erase your personal data, under certain conditions.</>,
            <><B>Right to Restrict Processing:</B> You have the right to request that we restrict the processing of your personal data, under certain conditions.</>,
            <><B>Right to Data Portability:</B> You have the right to request that we transfer the data we have collected to another organization, or directly to you, under certain conditions.</>,
          ]}
        />
      </>
    ),
  },
  {
    id: "childrens-privacy",
    title: "Children's Privacy",
    body: (
      <P>
        Our Service does not address anyone under the age of 13 ("Children"). We do not knowingly collect personally identifiable information from anyone under the age of 13. If you are a parent or guardian and you are aware that your child has provided us with Personal Data, please contact us. If we become aware that we have collected Personal Data from children without verification of parental consent, we take steps to remove that information from our servers.
      </P>
    ),
  },
  {
    id: "changes",
    title: "Changes to This Privacy Policy",
    body: (
      <>
        <P>
          We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date at the top of this Privacy Policy.
        </P>
        <P>
          You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
        </P>
      </>
    ),
  },
];

export default function PrivacyPolicy() {
  return (
    <LegalPage
      label="Your privacy"
      title="Privacy Policy"
      intro="At Web Nova Crew, we are committed to protecting your privacy and ensuring the security of your personal information."
      updated="December 7, 2025"
      sections={SECTIONS}
      contactText="If you have any questions about this Privacy Policy, please contact us:"
    />
  );
}
