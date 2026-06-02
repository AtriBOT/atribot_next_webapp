export default function RefundPolicy() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-gray-900">Refund Policy</h1>
      
      <div className="prose prose-lg max-w-none">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">1. Return Eligibility</h2>
          <p className="text-gray-700 leading-relaxed">
            We have a 14-day return policy, which means you have 14 days after receiving your item to request a return. To be eligible for a return, your item must be in the same condition that you received it, unworn or unused, with tags, and in its original packaging. You'll also need the receipt or proof of purchase.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">2. Non-returnable Items</h2>
          <p className="text-gray-700 leading-relaxed">
            Certain types of items cannot be returned, such as custom products (such as special orders or personalized items), and digital products (like downloadable code or course access once accessed). Please get in touch if you have questions or concerns about your specific item.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">3. Exchanges</h2>
          <p className="text-gray-700 leading-relaxed">
            The fastest way to ensure you get what you want is to return the item you have, and once the return is accepted, make a separate purchase for the new item.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">4. Refunds</h2>
          <p className="text-gray-700 leading-relaxed">
            We will notify you once we've received and inspected your return, and let you know if the refund was approved or not. If approved, you'll be automatically refunded on your original payment method. Please remember it can take some time for your bank or credit card company to process and post the refund too.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">5. Contact Information</h2>
          <p className="text-gray-700 leading-relaxed">
            To start a return, you can contact us through our contact page or at support@atribot.com. If your return is accepted, we’ll send you a return shipping label, as well as instructions on how and where to send your package.
          </p>
        </section>
      </div>

      <div className="mt-12 pt-8 border-t border-gray-200">
        <p className="text-sm text-gray-500">Last updated: {new Date().toLocaleDateString()}</p>
      </div>
    </div>
  );
}
