export default function WarrantyPolicy() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-gray-900">Warranty Policy</h1>
      
      <div className="prose prose-lg max-w-none">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">1. Limited Warranty</h2>
          <p className="text-gray-700 leading-relaxed">
            AtriBOT warrants that our hardware products will be free from defects in materials and workmanship for a period of 90 days from the date of purchase. This warranty is limited to the original purchaser and is non-transferable.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">2. What is Covered</h2>
          <p className="text-gray-700 leading-relaxed">
            This warranty covers manufacturing defects in electronic components, motors, and structural parts of the kits under normal use conditions as described in our documentation.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">3. What is Not Covered</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            This warranty does not cover:
          </p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Damage caused by improper assembly or misuse.</li>
            <li>Damage resulting from unauthorized modifications or repairs.</li>
            <li>Batteries or other consumable parts.</li>
            <li>Software or firmware issues (covered under our digital support).</li>
            <li>Accidental damage, exposure to liquids, or extreme environments.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">4. How to Claim Warranty</h2>
          <p className="text-gray-700 leading-relaxed">
            To make a warranty claim, please contact our support team with your order number, a description of the defect, and photos or videos showing the issue. We will, at our discretion, either repair the defective part, replace it with a new or refurbished part, or issue a refund.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">5. Disclaimer</h2>
          <p className="text-gray-700 leading-relaxed">
            This warranty gives you specific legal rights, and you may also have other rights which vary from state to state or country to country. Except as provided in this warranty, AtriBOT shall not be liable for any direct, indirect, or consequential damages.
          </p>
        </section>
      </div>

      <div className="mt-12 pt-8 border-t border-gray-200">
        <p className="text-sm text-gray-500">Last updated: {new Date().toLocaleDateString()}</p>
      </div>
    </div>
  );
}
