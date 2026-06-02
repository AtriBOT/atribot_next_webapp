export default function SafetyPolicy() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-gray-900">Safety Policy</h1>
      
      <div className="prose prose-lg max-w-none">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">1. Adult Supervision</h2>
          <p className="text-gray-700 leading-relaxed">
            All AtriBOT kits and projects should be completed under the supervision of an adult, especially when working with batteries, small parts, or tools. Ensure that the learning environment is safe and well-lit.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">2. Battery Safety</h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            Proper battery handling is crucial:
          </p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Never short-circuit batteries.</li>
            <li>Ensure correct polarity (+/-) when inserting batteries.</li>
            <li>Remove batteries when the project is not in use for a long time.</li>
            <li>Do not mix old and new batteries or different types of batteries.</li>
            <li>Dispose of batteries according to local environmental regulations.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">3. Small Parts Warning</h2>
          <p className="text-gray-700 leading-relaxed">
            Many AtriBOT kits contain small parts such as screws, nuts, and electronic components. These present a choking hazard and are not suitable for children under 3 years old. Keep small parts away from younger siblings and pets.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">4. Tool Safety</h2>
          <p className="text-gray-700 leading-relaxed">
            If your project requires tools like screwdrivers or pliers, ensure they are used correctly. If soldering is required (only for advanced kits), it must be performed by an adult or under close expert supervision in a well-ventilated area.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">5. Project Integrity</h2>
          <p className="text-gray-700 leading-relaxed">
            Before powering on any project, double-check all connections against the circuit diagram. Incorrect wiring can cause components to overheat or fail. If any component becomes unusually hot, disconnect the power immediately.
          </p>
        </section>
      </div>

      <div className="mt-12 pt-8 border-t border-gray-200">
        <p className="text-sm text-gray-500">Last updated: {new Date().toLocaleDateString()}</p>
      </div>
    </div>
  );
}
