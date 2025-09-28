import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white dark:text-gray-200 relative py-4 transition-colors duration-300">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="text-center">
          <h6 className="mb-4">
            © {currentYear} Sagar Kushwaha. All rights reserved ❤️
          </h6>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
