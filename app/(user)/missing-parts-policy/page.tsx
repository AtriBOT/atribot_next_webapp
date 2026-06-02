export default function MissingPartsPolicy() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-gray-900">Missing Parts Policy</h1>
      
      <div className="prose prose-lg max-w-none">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">1. Reporting Missing Parts</h2>
          <p className="text-gray-700 leading-relaxed">
            While we strive for perfection in every kit, occasionally a part might be missing. If you find that a component is missing from your AtriBOT kit, please report it to us within 14 days of receiving your order.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">2. How to Report</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            To report a missing part, please use our contact form and provide:
          </p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Your order number.</li>
            <li>The name of the kit.</li>
            <li>The specific part name and quantity missing (refer to the parts list in the manual).</li>
            <li>A photo of the remaining components in the kit.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">3. Our Resolution</h2>
          <p className="text-gray-700 leading-relaxed">
            Once verified, we will ship the missing components to you free of charge via standard shipping. We aim to process and ship replacement parts within 2-3 business days.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">4. Incorrect Parts</h2>
          <p className="text-gray-700 leading-relaxed">
            If you have received an incorrect part instead of what was listed, please follow the same reporting procedure. We may ask you to return the incorrect part depending on its value.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">5. Exceptions</h2>
          <p className="text-gray-700 leading-relaxed">
            This policy does not cover parts that have been lost or damaged by the user during assembly. For such cases, you can check our store to purchase individual replacement components.
          </p>
        </section>
      </div>

      <div className="mt-12 pt-8 border-t border-gray-200">
        <p className="text-sm text-gray-500">Last updated: {new Date().toLocaleDateString()}</p>
      </div>
    </div>
  );
}
