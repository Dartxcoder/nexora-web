import type { Metadata } from "next";
import LegalPage, { type Section } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Disclaimer | Bayiki" };

const sections: Section[] = [
  ["General information", ["The content of this website is for general information about our services. It is not a binding offer, and it is not legal, financial or professional advice.", "We try to keep it accurate and current, but we do not promise that every detail is complete or free from error. Your accepted quotation defines what we will deliver."]],
  ["Business results", ["Software, automation and design can support your work, but results depend on many things, including your market, data and how the product is used.", "We do not guarantee any particular sales, profit, traffic, search ranking, app store approval or time saved."]],
  ["AI agents and automation", ["AI tools can misunderstand a request or give wrong or incomplete answers.", "Important outputs and actions should be checked by a person. AI agents must not be relied upon for emergency, medical, legal or financial decisions.", "Automated tasks can stop or behave differently when a connected tool changes, so they should be monitored."]],
  ["Security and availability", ["We take reasonable care, but no website, app or network can be promised to be completely secure, uninterrupted or free of bugs.", "Please protect your passwords and keys, apply updates and keep backups."]],
  ["Third parties and names", ["Links and tools from other companies are governed by their own terms and policies. Mentioning them does not mean they endorse us.", "Names, logos and trademarks of other companies belong to their respective owners. Any resemblance to another name is not intended to suggest a connection or endorsement.", "If you believe anything on this website affects your rights, contact us and we will review it promptly."]],
  ["Use of this website", ["You use this website at your own discretion. To the extent permitted by law, we are not responsible for loss caused only by relying on general website content.", "This does not limit the commitments we make to clients in our Terms and Conditions or any rights given to you by law."]],
];

export default function Disclaimer() {
  return <LegalPage title="Disclaimer" intro="Please read this to understand the limits of the information on this website and of the technology we build." sections={sections} />;
}
