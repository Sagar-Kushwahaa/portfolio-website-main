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
      <div className="md:p-7 py-7 flex flex-col gap-3 bg-gray-200">
        <h3 className="text-2xl ml-150 font-semibold underline underline-offset-8 text-red-600">
          Skills & Expertise
        </h3>
        <p className="text-gray-500 text-lg ml-75 font-semibold">
          A collection of my technical skills and expertise honed through
          various projects and experiences
        </p>
        <div className="border border-red-200 rounded-lg md:p-7 py-7 w-120 h-100 ml-20  flex flex-col gap-8 mt-8 items-center shadow-lg shadow-red-300">
          <h3 className="text-2xl font-semibold text-red-600">FRONTEND</h3>
          <div className=" flex items-center justify-center flex-wrap gap-3">
            <div className="border border-red-300 flex items-center gap-1 w-max px-2 py-1 rounded-lg shadow-md shadow-red-300">
              <img src={Html} alt="" className="w-10" />
              <span className="font-semibold">HTML</span>
            </div>
            <div className="border border-red-300 flex items-center gap-1 w-max px-2 py-1 rounded-lg shadow-md shadow-red-300">
              <img src={Css} alt="" className="w-8" />
              <span className="font-semibold">CSS</span>
            </div>
            <div className="border border-red-300 flex items-center gap-1 w-max px-2 py-1 rounded-lg shadow-md shadow-red-300">
              <img src={Javascript} alt="" className="w-10" />
              <span className="font-semibold">Javascript</span>
            </div>
            <div className="border border-red-300 flex items-center gap-1 w-max px-2 py-1 rounded-lg shadow-md shadow-red-300">
              <img src={ReactLogo} alt="" className="w-8 rounded-full" />
              <span className="font-semibold">React</span>
            </div>
            <div className="border border-red-300 flex items-center gap-1 w-max px-2 py-1 rounded-lg shadow-md shadow-red-300">
              <img src={Tailwind} alt="" className="w-8 rounded-full" />
              <span className="font-semibold">Tailwind Css</span>
            </div>
            <div className="border border-red-300 flex items-center gap-1 w-max px-2 py-1 rounded-lg shadow-md shadow-red-300">
              <img src={Bootstrap} alt="" className="w-10" />
              <span className="font-semibold">Bootstrap</span>
            </div>
            <div className="border border-red-300 flex items-center gap-1 w-max px-2 py-1 rounded-lg shadow-md shadow-red-300">
              <img src={NextJs} alt="" className="w-9" />
              <span className="font-semibold">Next Js</span>
            </div>
            <div className="border border-red-300 flex items-center gap-1 w-max px-2 py-1 rounded-lg shadow-md shadow-red-300">
              <img src={Materialui} alt="" className="w-10" />
              <span className="font-semibold">MaterialUI</span>
            </div>
          </div>
        </div>

        {/* Tools Section */}
        <div className="border border-red-200 rounded-lg absolute inset-x-170 mt-29 md:p-7 py-7 w-120 h-100 ml-20  flex flex-col gap-8  items-center shadow-lg shadow-red-300">
          <h3 className="text-2xl font-semibold text-red-600">Tools</h3>
          <div className="flex items-center justify-center flex-wrap gap-3">
            <div className="border border-red-300 flex items-center gap-1 w-max px-2 py-1 rounded-lg shadow-md shadow-red-300">
              <img src={Git} alt="" className="w-10" />
              <span className="font-semibold">Git</span>
            </div>

            <div className="border border-red-300 flex items-center gap-1 w-max px-2 py-1 rounded-lg shadow-md shadow-red-300">
              <img src={Github} alt="" className="w-10" />
              <span className="font-semibold">GitHub</span>
            </div>

            <div className="border border-red-300 flex items-center gap-1 w-max px-2 py-1 rounded-lg shadow-md shadow-red-300">
              <img src={Vscode} alt="" className="w-10" />
              <span className="font-semibold">VS Code</span>
            </div>

            <div className="border border-red-300 flex items-center gap-1 w-max px-2 py-1 rounded-lg shadow-md shadow-red-300">
              <img src={Vercel} alt="" className="w-10" />
              <span className="font-semibold">Vercel</span>
            </div>

            <div className="border border-red-300 flex items-center gap-1 w-max px-2 py-1 rounded-lg shadow-md shadow-red-300">
              <img src={Netlify} alt="" className="w-10" />
              <span className="font-semibold">Netlify</span>
            </div>

            <div className="border border-red-300 flex items-center gap-1 w-max px-2 py-1 rounded-lg shadow-md shadow-red-300">
              <img src={Figma} alt="" className="w-7" />
              <span className="font-semibold">Figma</span>
            </div>

            <div className="border border-red-300 flex items-center gap-1 w-max px-2 py-1 rounded-lg shadow-md shadow-red-300">
              <img src={Postman} alt="" className="w-10" />
              <span className="font-semibold">Postman</span>
            </div>

            <div className="border border-red-300 flex items-center gap-1 w-max px-2 py-1 rounded-lg shadow-md shadow-red-300">
              <img src={Reacthook} alt="" className="w-10" />
              <span className="font-semibold">React Hook</span>
            </div>

            <div className="border border-red-300 flex items-center gap-1 w-max px-2 py-1 rounded-lg shadow-md shadow-red-300">
              <img src={Fakestore} alt="" className="w-10" />
              <span className="font-semibold">FakeStore API</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
