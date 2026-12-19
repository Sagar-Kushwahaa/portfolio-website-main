import Github from "../assets/GithHub.png";

const Cards = ({ item }) => (
  <article className="flex h-full w-full max-w-sm flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
    <img src={item.image} alt="" loading="lazy" className="h-48 w-full object-cover object-top" />
    <div className="flex flex-1 flex-col p-4">
      <h3 className="text-xl font-semibold text-gray-800 dark:text-white">{item.title}</h3>
      <p className="mb-4 mt-2 flex-1 leading-relaxed text-gray-600 dark:text-gray-300">{item.desc}</p>
      <div className="flex flex-wrap gap-3">
        <a
          href={item.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Live preview of ${item.title}`}
          className="rounded-md bg-red-600 px-4 py-2 text-center text-white transition-colors hover:bg-red-700"
        >
          Live Preview
        </a>
        <a
          href={item.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`GitHub repository for ${item.title}`}
          className="flex items-center gap-2 rounded-md bg-gray-900 px-4 py-2 text-white transition-colors hover:bg-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600"
        >
          <img src={Github} alt="" className="h-5 w-5" />
          GitHub
        </a>
      </div>
    </div>
  </article>
);

export default Cards;
