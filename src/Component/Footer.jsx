import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-gray-900 text-white relative py-4">
      <div className="container ml-10 px-4 ">
        <div className="md:col-span-2 text-center justify-center">
          <h6 className=" mb-4">
            © {currentYear} Sagar Kushwaha. All rights reserved❤️
          </h6>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
