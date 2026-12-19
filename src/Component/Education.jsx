const qualifications = [
  {
    title: "Bachelor of Business Administration (BBA)",
    institution: "C. Abdul Hakeem College of Engineering and Technology",
    awardingBody: "Anna University",
    year: "2026",
    result: "First Class · 7.66 CGPA",
  },
  {
    title: "Class XII (+2), Commerce",
    institution: "Boisar Military School & Jr. College",
    awardingBody: "Maharashtra State Board of Secondary and Higher Secondary Education",
    year: "2023",
    result: "83.67%",
  },
];

const Education = () => (
  <section id="education" className="bg-gray-100 px-6 py-12 transition-colors duration-300 dark:bg-gray-800 sm:px-8">
    <div className="mx-auto max-w-5xl">
      <h2 className="text-3xl font-semibold text-gray-900 dark:text-white">Education &amp; Qualifications</h2>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {qualifications.map(({ title, institution, awardingBody, year, result }) => (
          <article key={title} className="rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900 sm:p-6">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{title}</h3>
            <p className="mt-2 text-gray-700 dark:text-gray-200">{institution}</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{awardingBody}</p>
            <p className="mt-3 font-medium text-red-700 dark:text-red-400">{year} · {result}</p>
          </article>
        ))}
      </div>
      <p className="mt-5 text-gray-700 dark:text-gray-300">
        <span className="font-semibold">Additional training</span> · Frontend with React, Skill Shikshya, June–September 2025
      </p>
    </div>
  </section>
);

export default Education;
