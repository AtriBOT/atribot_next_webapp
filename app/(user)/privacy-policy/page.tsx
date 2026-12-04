export default function PrivacyPolicy() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-gray-900">Privacy Policy</h1>
      
      <div className="prose prose-lg max-w-none">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">1. Introduction</h2>
          <p className="text-gray-700 leading-relaxed">
            AtriBOT ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">2. Information We Collect</h2>
          <p className="text-gray-700 leading-relaxed mb-3">We may collect information about you in a variety of ways, including:</p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>
              <strong>Personal Information:</strong> Name, email address, phone number, and other contact information you provide.
            </li>
            <li>
              <strong>Usage Data:</strong> Information about how you use our website, including IP address, browser type, device information, and pages visited.
            </li>
            <li>
              <strong>Cookies and Tracking:</strong> We use cookies and similar technologies to collect information about your browsing behavior.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">3. How We Use Your Information</h2>
          <p className="text-gray-700 leading-relaxed mb-3">We use the information we collect for various purposes, including:</p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>To provide, maintain, and improve our services</li>
            <li>To provide you with access to our simulations and features</li>
            <li>To send you technical notices and support messages</li>
            <li>To respond to your comments and questions</li>
            <li>To monitor and analyze trends, usage, and activities</li>
            <li>To detect, prevent, and address technical issues</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">4. Information Sharing</h2>
          <p className="text-gray-700 leading-relaxed">
            We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy. We may share your information with:
          </p>
          <ul className="list-disc pl-6 mt-3 text-gray-700 space-y-2">
            <li>
              <strong>Service Providers:</strong> Third parties who assist us in operating our website and conducting our business.
            </li>
            <li>
              <strong>Legal Requirements:</strong> When required by law or to protect our rights, property, or safety.
            </li>
            <li>
              <strong>Business Transfers:</strong> In connection with any merger, sale of assets, or transfer of all or a portion of our business.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">5. Data Security</h2>
          <p className="text-gray-700 leading-relaxed">
            We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">6. Your Rights</h2>
          <p className="text-gray-700 leading-relaxed mb-3">You have certain rights regarding your personal information, including:</p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>The right to access and obtain a copy of your personal information</li>
            <li>The right to correct inaccurate information</li>
            <li>The right to request deletion of your personal information</li>
            <li>The right to object to processing of your personal information</li>
            <li>The right to data portability</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">7. Cookies Policy</h2>
          <p className="text-gray-700 leading-relaxed">
            We use cookies and similar tracking technologies to track activity on our website and hold certain information. Cookies are files with a small amount of data which may include an anonymous unique identifier. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">8. Children's Privacy</h2>
          <p className="text-gray-700 leading-relaxed">
            Our website is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and you believe your child has provided us with personal information, please contact us.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">9. Changes to This Privacy Policy</h2>
          <p className="text-gray-700 leading-relaxed">
            We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">10. Contact Us</h2>
          <p className="text-gray-700 leading-relaxed">
            If you have any questions about this Privacy Policy, please contact us at:
          </p>
          <ul className="list-none pl-0 mt-3 text-gray-700 space-y-1">
            <li>Email: info@atribot.in</li>
            <li>Phone: +91 8931796028</li>
            <li>Address: R&amp;R Colony, pudi, Atchutapuram, Visakhapatnam, AP - 531011</li>
          </ul>
        </section>
      </div>

      <div className="mt-12 pt-8 border-t border-gray-200">
        <p className="text-sm text-gray-500">Last updated: {new Date().toLocaleDateString()}</p>
      </div>
    </div>
  );
}
