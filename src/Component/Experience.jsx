const Experience = () => (
  <section id="experience" className="bg-white px-6 py-12 transition-colors duration-300 dark:bg-gray-900 sm:px-8">
    <div className="mx-auto max-w-5xl">
      <h2 className="text-3xl font-semibold text-gray-900 dark:text-white">Work Experience</h2>
      <article className="mt-6 rounded-lg border border-gray-200 border-l-4 border-l-red-600 p-5 dark:border-gray-700 dark:border-l-red-400 sm:p-7">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Aarnica Processing Industries Pvt. Ltd.</h3>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">Parwanipur, Nepal · Magh 2082 BS – Present</p>

        <div className="mt-5 grid gap-6 md:grid-cols-2">
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Junior Account Executive and Stock Incharge</h4>
            <ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed text-gray-600 dark:text-gray-300">
              <li>Record daily transactions in Tally, handle banking, and review receivables and payables aging.</li>
              <li>Track raw fabric, work in progress, and dispatches in URJA ERP. Reconcile stock against physical records and supplier delivery documents.</li>
              <li>Prepare management and stock reports and assist the CFO with cash-flow reports and projections.</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white">Account Assistant</h4>
            <ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed text-gray-600 dark:text-gray-300">
              <li>Maintain sales, purchase, receipt, and payment records and coordinate cheque deposits.</li>
              <li>Prepare cost sheets, bank balances, and VAT summaries. Maintain supporting records for account finalization and audits.</li>
            </ul>
          </div>
        </div>
      </article>
    </div>
  </section>
);

export default Experience;
