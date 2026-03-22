import React from 'react';
import { assets } from '../assets/assets';

const Footer = () => {
  const footerLinks = [
    {
      title: 'COMPANY',
      links: ['Home', 'About', 'Privacy Policy', 'Career', 'Delivery'],
    },
    {
      title: 'PRODUCTS',
      links: ['Features', 'Pricing', 'Blog', 'FAQs', 'Reviews'],
    },
    {
      title: 'SUPPORT',
      links: ['Contact Us', 'Help Center', 'Terms of Service', 'Sitemap', 'Feedback'],
    },
  ];

  return (
    <div className="grid sm:grid-cols-[3fr_1fr_1fr_1fr] gap-14 my-10 mt-40 text-sm px-5">
      <div>
        <img src={assets.logo} className="mb-5 w-32" alt="Logo" />
        <p className="w-full md:w-2/3 text-gray-600">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa,
          voluptatum illo quaerat neque quae doloribus.
        </p>
      </div>

      {footerLinks.map((section, index) => (
        <div key={index}>
          <p className="text-xl font-medium mb-5">{section.title}</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            {section.links.map((link, i) => (
              <li key={i}>{link}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Footer;
