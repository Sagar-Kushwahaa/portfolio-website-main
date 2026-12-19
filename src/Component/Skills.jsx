const skillGroups = [
  {
    title: "Accounting & Reporting",
    skills: ["Bookkeeping", "Banking operations", "Receivables and payables aging", "Cost sheets and VAT summaries", "Excel and MIS reporting", "Tally"],
  },
  {
    title: "Inventory & ERP",
    skills: ["URJA ERP", "Stock reconciliation", "Inventory and warehouse management", "Lot and job card tracking", "Work-in-progress monitoring", "Dispatch and stock reporting"],
  },
  {
    title: "Front-End Development",
    skills: ["HTML and CSS", "JavaScript", "React", "Next.js", "Tailwind CSS", "Git and GitHub"],
  },
];

const Skills = () => (
  <section id="skills" className="bg-white px-6 py-12 transition-colors duration-300 dark:bg-gray-900 sm:px-8">
    <div className="mx-auto max-w-5xl">
      <h2 className="text-3xl font-semibold text-gray-900 dark:text-white">Skills</h2>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {skillGroups.map(({ title, skills }) => (
          <article key={title} className="rounded-lg border border-gray-200 p-5 dark:border-gray-700 sm:p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-gray-600 dark:text-gray-300">
              {skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
