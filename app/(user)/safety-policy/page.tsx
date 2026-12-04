export default function SafetyPolicy() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-gray-900">Safety Policy</h1>

      <div className="prose prose-lg max-w-none">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">1. Responsible Use</h2>
          <p className="text-gray-700 leading-relaxed">
            AtriBOT simulations are interactive, browser-based learning tools intended for educational use. Please use them responsibly and only for their intended learning purpose. Do not attempt to misuse, modify or overload the simulations in ways that could disrupt the service for others.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">2. Online Safety</h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            When using AtriBOT, keep these basic online safety habits in mind:
          </p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Never share personal information such as your full name, address or school details in any interactive field.</li>
            <li>Use a trusted device and a secure, up-to-date browser.</li>
            <li>If an account is used, keep your sign-in details private and never share your password.</li>
            <li>Report any content that looks unsafe or inappropriate using the Contact Us page.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">3. Screen Time &amp; Breaks</h2>
          <p className="text-gray-700 leading-relaxed">
            Interactive learning is best in healthy amounts. We encourage regular breaks, good posture and sensible screen time, especially for younger learners. Aim to balance on-screen experimentation with offline activities.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">4. Parental Guidance</h2>
          <p className="text-gray-700 leading-relaxed">
            AtriBOT is designed with young learners in mind. For children, we recommend that a parent, guardian or teacher is involved — helping choose suitable simulations, guiding the learning and supervising time spent online.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">5. Reporting Issues</h2>
          <p className="text-gray-700 leading-relaxed">
            If you notice a simulation behaving unexpectedly, a broken feature or anything that feels unsafe, please let us know through our Contact Us page. Your feedback helps us keep the platform safe and reliable for everyone.
          </p>
        </section>
      </div>

      <div className="mt-12 pt-8 border-t border-gray-200">
        <p className="text-sm text-gray-500">Last updated: {new Date().toLocaleDateString()}</p>
      </div>
    </div>
  );
}
