import React from "react";
import Html from "../assets/Html.png";
import Css from "../assets/CSS.png";
import Javascript from "../assets/JS.png";
import ReactLogo from "../assets/React.png";
import Tailwind from "../assets/Tailwind Css.png";
import Bootstrap from "../assets/Bootstrap.png";
import NextJs from "../assets/NextJs.png";
import Materialui from "../assets/Materialui.png";

import Git from "../assets/Git.png";
import Github from "../assets/Github.png";
import Vscode from "../assets/Vscode.png";
import Vercel from "../assets/Vercel.png";
import Netlify from "../assets/Netlify.png";
import Figma from "../assets/Figma.png";
import Postman from "../assets/Postman.png";
import Reacthook from "../assets/Reacthook.png";
import Fakestore from "../assets/Fakestore.png";

const Skills = () => {
  return (
    <div className="relative" id="skills">
      <div className="md:p-7 py-7 px-4 bg-gray-200 dark:bg-gray-800 overflow-hidden transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-2xl md:text-3xl lg:text-4xl text-center font-semibold underline underline-offset-8 text-red-600 dark:text-red-400 mb-4">
            Skills & Expertise
          </h3>
          <p className="text-gray-500 dark:text-gray-300 text-lg text-center font-semibold max-w-4xl mx-auto mb-8">
            A collection of my technical skills and expertise honed through
            various projects and experiences
          </p>

          {/* Skills Grid Container */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">

            {/* Frontend Skills */}
            <div className="bg-white dark:bg-gray-700 border border-red-200 dark:border-red-800 rounded-lg p-6 flex flex-col gap-6 shadow-lg shadow-red-300 dark:shadow-red-900/50 hover:shadow-xl transition-all duration-300">
              <h3 className="text-2xl font-semibold text-red-600 dark:text-red-400 text-center">FRONTEND</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                <div className="border border-red-300 flex items-center gap-2 px-3 py-2 rounded-lg shadow-md shadow-red-300 hover:shadow-lg transition-shadow">
                  <img src={Html} alt="HTML" className="w-8 h-8 flex-shrink-0" />
                  <span className="font-semibold text-sm">HTML</span>
                </div>
                <div className="border border-red-300 flex items-center gap-2 px-3 py-2 rounded-lg shadow-md shadow-red-300 hover:shadow-lg transition-shadow">
                  <img src={Css} alt="CSS" className="w-8 h-8 flex-shrink-0" />
                  <span className="font-semibold text-sm">CSS</span>
                </div>
                <div className="border border-red-300 flex items-center gap-2 px-3 py-2 rounded-lg shadow-md shadow-red-300 hover:shadow-lg transition-shadow">
                  <img src={Javascript} alt="JavaScript" className="w-8 h-8 flex-shrink-0" />
                  <span className="font-semibold text-sm">JavaScript</span>
                </div>
                <div className="border border-red-300 flex items-center gap-2 px-3 py-2 rounded-lg shadow-md shadow-red-300 hover:shadow-lg transition-shadow">
                  <img src={ReactLogo} alt="React" className="w-8 h-8 rounded-full flex-shrink-0" />
                  <span className="font-semibold text-sm">React</span>
                </div>
                <div className="border border-red-300 flex items-center gap-2 px-3 py-2 rounded-lg shadow-md shadow-red-300 hover:shadow-lg transition-shadow">
                  <img src={Tailwind} alt="Tailwind CSS" className="w-8 h-8 rounded-full flex-shrink-0" />
                  <span className="font-semibold text-sm">Tailwind</span>
                </div>
                <div className="border border-red-300 flex items-center gap-2 px-3 py-2 rounded-lg shadow-md shadow-red-300 hover:shadow-lg transition-shadow">
                  <img src={Bootstrap} alt="Bootstrap" className="w-8 h-8 flex-shrink-0" />
                  <span className="font-semibold text-sm">Bootstrap</span>
                </div>
                <div className="border border-red-300 flex items-center gap-2 px-3 py-2 rounded-lg shadow-md shadow-red-300 hover:shadow-lg transition-shadow">
                  <img src={NextJs} alt="Next.js" className="w-8 h-8 flex-shrink-0" />
                  <span className="font-semibold text-sm">Next.js</span>
                </div>
                <div className="border border-red-300 flex items-center gap-2 px-3 py-2 rounded-lg shadow-md shadow-red-300 hover:shadow-lg transition-shadow">
                  <img src={Materialui} alt="Material UI" className="w-8 h-8 flex-shrink-0" />
                  <span className="font-semibold text-sm">Material UI</span>
                </div>
              </div>
            </div>

            {/* Tools Section */}
            <div className="bg-white dark:bg-gray-700 border border-red-200 dark:border-red-800 rounded-lg p-6 flex flex-col gap-6 shadow-lg shadow-red-300 dark:shadow-red-900/50 hover:shadow-xl transition-all duration-300">
              <h3 className="text-2xl font-semibold text-red-600 dark:text-red-400 text-center">TOOLS</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                <div className="border border-red-300 flex items-center gap-2 px-3 py-2 rounded-lg shadow-md shadow-red-300 hover:shadow-lg transition-shadow">
                  <img src={Git} alt="Git" className="w-8 h-8 flex-shrink-0" />
                  <span className="font-semibold text-sm">Git</span>
                </div>
                <div className="border border-red-300 flex items-center gap-2 px-3 py-2 rounded-lg shadow-md shadow-red-300 hover:shadow-lg transition-shadow">
                  <img src={Github} alt="GitHub" className="w-8 h-8 flex-shrink-0" />
                  <span className="font-semibold text-sm">GitHub</span>
                </div>
                <div className="border border-red-300 flex items-center gap-2 px-3 py-2 rounded-lg shadow-md shadow-red-300 hover:shadow-lg transition-shadow">
                  <img src={Vscode} alt="VS Code" className="w-8 h-8 flex-shrink-0" />
                  <span className="font-semibold text-sm">VS Code</span>
                </div>
                <div className="border border-red-300 flex items-center gap-2 px-3 py-2 rounded-lg shadow-md shadow-red-300 hover:shadow-lg transition-shadow">
                  <img src={Vercel} alt="Vercel" className="w-8 h-8 flex-shrink-0" />
                  <span className="font-semibold text-sm">Vercel</span>
                </div>
                <div className="border border-red-300 flex items-center gap-2 px-3 py-2 rounded-lg shadow-md shadow-red-300 hover:shadow-lg transition-shadow">
                  <img src={Netlify} alt="Netlify" className="w-8 h-8 flex-shrink-0" />
                  <span className="font-semibold text-sm">Netlify</span>
                </div>
                <div className="border border-red-300 flex items-center gap-2 px-3 py-2 rounded-lg shadow-md shadow-red-300 hover:shadow-lg transition-shadow">
                  <img src={Figma} alt="Figma" className="w-8 h-8 flex-shrink-0" />
                  <span className="font-semibold text-sm">Figma</span>
                </div>
                <div className="border border-red-300 flex items-center gap-2 px-3 py-2 rounded-lg shadow-md shadow-red-300 hover:shadow-lg transition-shadow">
                  <img src={Postman} alt="Postman" className="w-8 h-8 flex-shrink-0" />
                  <span className="font-semibold text-sm">Postman</span>
                </div>
                <div className="border border-red-300 flex items-center gap-2 px-3 py-2 rounded-lg shadow-md shadow-red-300 hover:shadow-lg transition-shadow">
                  <img src={Reacthook} alt="React Hook" className="w-8 h-8 flex-shrink-0" />
                  <span className="font-semibold text-sm">React Hook</span>
                </div>
                <div className="border border-red-300 flex items-center gap-2 px-3 py-2 rounded-lg shadow-md shadow-red-300 hover:shadow-lg transition-shadow col-span-2">
                  <img src={Fakestore} alt="FakeStore API" className="w-8 h-8 flex-shrink-0" />
                  <span className="font-semibold text-sm">FakeStore API</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
