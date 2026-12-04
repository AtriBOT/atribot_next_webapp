export default function Disclaimer() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-gray-900">Legal Disclaimer</h1>
      
      <div className="prose prose-lg max-w-none">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">1. General Information</h2>
          <p className="text-gray-700 leading-relaxed">
            The information provided on the AtriBOT website is for general educational and informational purposes only. All information is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, or completeness of any information on the site.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">2. Technical Accuracy</h2>
          <p className="text-gray-700 leading-relaxed">
            While we strive to make our simulations accurate and reliable, they are simplified educational models. Real-world systems involve many additional factors, and results in a simulation may differ from physical experiments. AtriBOT is not responsible for decisions or actions taken based on our simulations.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">3. External Links</h2>
          <p className="text-gray-700 leading-relaxed">
            The site may contain links to other websites or content belonging to or originating from third parties. Such external links are not investigated, monitored, or checked for accuracy, adequacy, validity, reliability, or completeness by us.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">4. Professional Advice</h2>
          <p className="text-gray-700 leading-relaxed">
            The site cannot and does not contain professional engineering or electronics advice. The information is provided for educational purposes only and is not a substitute for professional advice.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">5. Limitation of Liability</h2>
          <p className="text-gray-700 leading-relaxed">
            In no event shall AtriBOT be liable for any special, direct, indirect, consequential, or incidental damages or any damages whatsoever, whether in an action of contract, negligence or other tort, arising out of or in connection with the use of the service or the contents of the service.
          </p>
        </section>
      </div>

      <div className="mt-12 pt-8 border-t border-gray-200">
        <p className="text-sm text-gray-500">Last updated: {new Date().toLocaleDateString()}</p>
      </div>
    </div>
  );
}
