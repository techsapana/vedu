"use client";

import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

interface FAQ {
  question: string;
  answer: string;
}

export default function FAQsPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQ[] = [
    {
      question: "What are the key skills needed for a frontend developer?",
      answer:
        "Key skills include proficiency in HTML, CSS, JavaScript, understanding responsive design, experience with frameworks like React or Vue, and familiarity with Git. Soft skills like problem-solving, attention to detail, and teamwork are also essential.",
    },
    {
      question: "What is the role of a CSS preprocessor?",
      answer:
        "A CSS preprocessor like Sass or Less allows you to write maintainable, reusable CSS with variables, nested rules, and mixins, which is then compiled into standard CSS for the browser.",
    },
    {
      question: "How long does it take to complete a diploma program?",
      answer:
        "Most Vedu diploma programs are designed to be completed within 3 to 6 months. We offer flexible learning schedules including full-time, part-time, and weekend batches.",
    },
    {
      question: "Do you provide placement assistance?",
      answer:
        "Yes! Vedu provides placement support through resume workshops, mock interviews, career guidance, and access to our network of 2000+ industry partners.",
    },
    {
      question:
        "What is the difference between a certificate and diploma program?",
      answer:
        "Certificate programs are short-term (2-3 months) and focus on specific skills, while diploma programs (3-6 months) cover comprehensive topics in depth. Diplomas are recognized by international partners.",
    },
    {
      question: "Can I learn online or do I need to attend physical classes?",
      answer:
        "Vedu offers fully online, on-campus, and hybrid learning formats. All formats provide the same quality of instruction and certification.",
    },
    {
      question: "What kind of projects will I work on during the course?",
      answer:
        "Students work on real-world projects like e-commerce websites, mobile apps, dashboards, and CRM systems to build practical experience and a strong portfolio.",
    },
    {
      question: "Are there any prerequisites for enrolling in the courses?",
      answer:
        "Prerequisites vary by course. Beginner courses have none, while intermediate and advanced courses may require basic programming knowledge or prior course completion.",
    },
    {
      question: "What payment options are available?",
      answer:
        "Vedu offers flexible payment plans including full payment discounts, installments, EMIs, and scholarships for eligible students.",
    },
    {
      question: "Will I receive a certificate after course completion?",
      answer:
        "Yes! Upon completion, you will receive a globally recognized certificate from our international partner, boosting your employability and career prospects.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 md:pt-28 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
            Vedu FAQs
          </h1>
          <p className="text-gray-700 max-w-2xl mx-auto leading-relaxed">
            Find answers to the most common questions about our courses,
            learning formats, and career support. If you can’t find your answer,
            our team is here to help.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm border border-gray-200"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between py-5 px-6 text-left hover:bg-blue-50 transition group"
              >
                <span className="text-lg font-semibold text-blue-900 group-hover:text-blue-600">
                  {faq.question}
                </span>
                <span className="shrink-0 w-8 h-8 flex items-center justify-center text-blue-900 group-hover:text-blue-600">
                  {openIndex === index ? <FaMinus /> : <FaPlus />}
                </span>
              </button>
              <div
                className={`px-6 pb-5 overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-blue-50 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold text-blue-900 mb-4">
            Still have questions?
          </h3>
          <p className="text-gray-700 mb-6">
            Can&apos;t find the answer you&apos;re looking for? Our friendly
            team is here to help.
          </p>
          <a
            href="/contact-us"
            className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-lg transition"
          >
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
}
