import { IoniconsIconType } from "./types";

interface CategoryProps {
  id: string;
  title: string;
  icon: IoniconsIconType;
  color: string;
  bgColor: string;
}

interface FAQItem {
  question: string;
  answer: string;
  categoryId: string;
}

export const categories: CategoryProps[] = [
  {
    id: "1",
    title: "Getting Started",
    icon: "rocket-outline",
    color: "#007AFF",
    bgColor: "#E8F1FF",
  },
  {
    id: "2",
    title: "Emergency SOS",
    icon: "alert-circle-outline",
    color: "#FF3B30",
    bgColor: "#FFEBEA",
  },
  {
    id: "3",
    title: "Medical ID",
    icon: "medical-outline",
    color: "#FF9500",
    bgColor: "#FFF4E6",
  },
  {
    id: "4",
    title: "Location Privacy",
    icon: "location-outline",
    color: "#34C759",
    bgColor: "#E8F5E9",
  },
];

export const faqs: FAQItem[] = [
  {
    question: "How do I add a contact?",
    answer:
      "Go to Settings → Emergency Contacts, tap 'Add New Contact', fill in the name and phone number, then tap Save Contact.",
    categoryId: "1",
  },
  {
    question: "How do I update my Medical ID?",
    answer:
      "Go to Settings → Medical ID or open Edit Profile. You can update your blood type, allergies, medications, and medical conditions.",
    categoryId: "1",
  },
  {
    question: "Does the app make a sound when I send a report?",
    answer:
      "No. The report is sent without a sound. Your emergency contacts are not alerted by themselves: open the report and tap 'Text my emergency contacts'.",
    categoryId: "2",
  },
  {
    question: "How does real-time tracking work?",
    answer:
      "After you send a report, your location is shared with the emergency center while the app is open. It stops when the report is closed or when you tap Stop.",
    categoryId: "2",
  },
  {
    question: "Is my data shared with police?",
    answer:
      "Your report goes to the emergency center that handles it. For crashes or violence that can be a police center.",
    categoryId: "4",
  },
  {
    question: "Is my location always being tracked?",
    answer:
      "No. Your location is only read while you write a report and while live sharing is on for an open report.",
    categoryId: "4",
  },
  {
    question: "What data is stored in my Medical ID?",
    answer:
      "Your Medical ID stores your blood type, allergies, current medications, and medical conditions. It is saved in your account, and the center that handles your report can see it while the report is open.",
    categoryId: "3",
  },
  {
    question: "Can responders see my Medical ID?",
    answer:
      "Yes. The center that handles your report can see it while the report is open.",
    categoryId: "3",
  },
];
