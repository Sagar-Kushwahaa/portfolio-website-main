import hero from "../assets/Hero.png";

const Home = () => (
  <section id="home" className="bg-white dark:bg-zinc-900 transition-colors duration-300">
    <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 pt-12 sm:px-8 md:flex-row md:py-12 lg:gap-14">
      <div className="w-full md:w-3/5">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl lg:text-6xl">
          Sagar Prasad <span className="text-red-600 dark:text-red-400">Kushwaha</span>
        </h1>
        <p className="mt-4 text-xl font-semibold text-gray-800 dark:text-gray-200 sm:text-2xl">
          Accounting, Inventory &amp; ERP Operations
        </p>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-gray-600 dark:text-gray-300">
          I handle day-to-day accounting, stock reconciliation, and management reporting at Aarnica Processing Industries in Parwanipur, Nepal.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="https://drive.google.com/file/d/1Cl-vus-YwamiFgPv615JMaX6lIIWQLXV/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-red-600 px-5 py-3 font-medium text-white transition-colors hover:bg-red-700"
          >
            Download CV
          </a>
          <a
            href="#experience"
            className="rounded-md border border-gray-300 px-5 py-3 font-medium text-gray-800 transition-colors hover:bg-gray-100 dark:border-gray-600 dark:text-gray-100 dark:hover:bg-gray-800"
          >
            Work Experience
          </a>
        </div>
      </div>
      <img
        src={hero}
        alt="Illustration of Sagar Prasad Kushwaha"
        width="1487"
        height="1966"
        className="h-auto w-full max-w-64 self-center md:w-2/5 md:max-w-80"
      />
    </div>
  </section>
);

export default Home;
