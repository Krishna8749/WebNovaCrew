import { LegalPage, P, H3, List, type LegalSection } from "@/components/sections/legal/LegalPage";

const SECTIONS: LegalSection[] = [
  {
    id: "agreement",
    title: "Agreement to Terms",
    body: (
      <>
        <P>
          These Terms of Service ("Terms") govern your access to and use of the Web Nova Crew website located at webnovacrew.com (the "Service") operated by Web Nova Crew ("us," "we," or "our").
        </P>
        <P>
          By accessing or using the Service, you agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the Service. These Terms apply to all visitors, users, and others who access or use the Service.
        </P>
      </>
    ),
  },
  {
    id: "services",
    title: "Description of Services",
    body: (
      <>
        <P>
          Web Nova Crew provides custom web development, mobile app development, UI/UX design, and digital marketing services. Our services include but are not limited to:
        </P>
        <List
          items={[
            "Custom website design and development",
            "Mobile application development (iOS and Android)",
            "E-commerce solutions and integrations",
            "UI/UX design services",
            "Search Engine Optimization (SEO)",
            "Digital marketing and branding",
            "Website maintenance and support",
          ]}
        />
      </>
    ),
  },
  {
    id: "user-responsibilities",
    title: "User Responsibilities",
    body: (
      <>
        <P>When using our Service, you agree to:</P>
        <List
          items={[
            "Provide accurate and complete information when contacting us or using our services",
            "Use the Service only for lawful purposes and in accordance with these Terms",
            "Not use the Service in any way that could damage, disable, or impair the Service",
            "Not attempt to gain unauthorized access to any part of the Service",
            "Not use any automated system to access the Service without our permission",
          ]}
        />
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property Rights",
    body: (
      <>
        <P>
          The Service and its original content (excluding content provided by users), features, and functionality are and will remain the exclusive property of Web Nova Crew and its licensors. The Service is protected by copyright, trademark, and other laws of both India and foreign countries.
        </P>
        <P>
          Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of Web Nova Crew. All other trademarks, product names, and logos appearing on the Service are the property of their respective owners.
        </P>
        <H3>Client Work</H3>
        <P>
          Upon full payment for services rendered, clients receive ownership rights to the deliverables as specified in their individual service agreement. Web Nova Crew retains the right to display completed work in our portfolio unless otherwise agreed in writing.
        </P>
      </>
    ),
  },
  {
    id: "payment-terms",
    title: "Payment Terms",
    body: (
      <>
        <P>Payment terms for our services are as follows:</P>
        <List
          items={[
            "A deposit may be required before work commences, as specified in your project proposal",
            "Payment schedules are outlined in individual service agreements",
            "Late payments may result in project delays or suspension of services",
            "All prices are quoted in Indian Rupees (INR) unless otherwise specified",
            "Applicable taxes will be added to the quoted prices as per Indian law",
          ]}
        />
      </>
    ),
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of Liability",
    body: (
      <>
        <P>
          In no event shall Web Nova Crew, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from:
        </P>
        <List
          items={[
            "Your access to or use of or inability to access or use the Service",
            "Any conduct or content of any third party on the Service",
            "Any content obtained from the Service",
            "Unauthorized access, use, or alteration of your transmissions or content",
          ]}
        />
      </>
    ),
  },
  {
    id: "disclaimer",
    title: "Disclaimer",
    body: (
      <>
        <P>
          Your use of the Service is at your sole risk. The Service is provided on an "AS IS" and "AS AVAILABLE" basis. The Service is provided without warranties of any kind, whether express or implied, including, but not limited to, implied warranties of merchantability, fitness for a particular purpose, non-infringement, or course of performance.
        </P>
        <P>
          Web Nova Crew, its subsidiaries, affiliates, and its licensors do not warrant that the Service will function uninterrupted, secure, or available at any particular time or location; any errors or defects will be corrected; the Service is free of viruses or other harmful components; or the results of using the Service will meet your requirements.
        </P>
      </>
    ),
  },
  {
    id: "termination",
    title: "Termination",
    body: (
      <>
        <P>
          We may terminate or suspend your access immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
        </P>
        <P>
          Upon termination, your right to use the Service will immediately cease. If you wish to terminate your account, you may simply discontinue using the Service.
        </P>
      </>
    ),
  },
  {
    id: "governing-law",
    title: "Governing Law",
    body: (
      <>
        <P>These Terms shall be governed and construed in accordance with the laws of India, without regard to its conflict of law provisions.</P>
        <P>
          Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights. If any provision of these Terms is held to be invalid or unenforceable by a court, the remaining provisions of these Terms will remain in effect.
        </P>
        <P>
          Any disputes arising out of or relating to these Terms or the Service shall be subject to the exclusive jurisdiction of the courts located in Lucknow, Uttar Pradesh, India.
        </P>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to Terms",
    body: (
      <>
        <P>
          We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
        </P>
        <P>
          By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised terms. If you do not agree to the new terms, please stop using the Service.
        </P>
      </>
    ),
  },
];

export default function TermsOfService() {
  return (
    <LegalPage
      label="Legal agreement"
      title="Terms of Service"
      intro="Please read these Terms of Service carefully before using our website and services."
      updated="December 7, 2025"
      sections={SECTIONS}
      contactText="If you have any questions about these Terms of Service, please contact us:"
    />
  );
}
