import React from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

const PrivacyPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-md px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link to="/home" className="text-2xl font-bold text-indigo-600">
            QR Code Generator
          </Link>
          <Link
            to="/home"
            className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-1 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-xl p-8 md:p-12">
            <h1 className="text-4xl font-bold text-gray-800 mb-8">Privacy Policy</h1>
            <p className="text-sm text-gray-500 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

            <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">1. Introduction</h2>
                <p>
                  Welcome to QR Code Generator ("we," "our," or "us"). This Privacy Policy explains how we collect, use, 
                  disclose, and safeguard your information when you use our QR code generation service. By using our service, 
                  you agree to the collection and use of information in accordance with this policy.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">2. Information We Collect</h2>
                <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">2.1 Authentication Information</h3>
                <p>
                  We use Google Authentication to verify your identity. This process is handled by Google and we only receive 
                  basic profile information including:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Your name (display name)</li>
                  <li>Your email address</li>
                  <li>Your profile picture (if available)</li>
                  <li>Your unique user ID</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-3">2.2 QR Code Data</h3>
                <p>
                  When you generate QR codes, we store the following information in our database:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>The text or URL you entered to generate the QR code</li>
                  <li>The timestamp of when the QR code was generated</li>
                  <li>Your user ID (to associate QR codes with your account)</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">3. How We Use Your Information</h2>
                <p>We use the collected information for the following purposes:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>To provide and maintain our QR code generation service</li>
                  <li>To authenticate and identify you when you use our service</li>
                  <li>To store your QR code generation history for your convenience</li>
                  <li>To improve and optimize our service</li>
                  <li>To ensure the security and integrity of our service</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">4. Data Storage and Security</h2>
                <p>
                  Your data is stored securely using Firebase (Google Cloud Platform). We implement appropriate technical 
                  and organizational measures to protect your personal information against unauthorized access, alteration, 
                  disclosure, or destruction.
                </p>
                <p className="mt-4">
                  <strong>Important:</strong> While we take reasonable security measures, no method of transmission over 
                  the Internet or electronic storage is 100% secure. We cannot guarantee absolute security of your data.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">5. Data Access and Control</h2>
                <p>You have the right to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Access your QR code generation history at any time</li>
                  <li>Delete your account and associated data by contacting us</li>
                  <li>Request a copy of your stored data</li>
                </ul>
                <p className="mt-4">
                  To exercise these rights, please contact us through the appropriate channels.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">6. Third-Party Services</h2>
                <p>
                  Our service uses the following third-party services:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Google Authentication:</strong> For user authentication and login</li>
                  <li><strong>Firebase (Google Cloud Platform):</strong> For data storage and hosting</li>
                </ul>
                <p className="mt-4">
                  These services have their own privacy policies. We encourage you to review their privacy policies to 
                  understand how they handle your information.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">7. Cookies and Tracking</h2>
                <p>
                  We use Firebase Authentication which may use cookies or similar tracking technologies to maintain your 
                  login session. You can control cookie preferences through your browser settings.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">8. Children's Privacy</h2>
                <p>
                  Our service is not intended for children under the age of 13. We do not knowingly collect personal 
                  information from children under 13. If you are a parent or guardian and believe your child has provided 
                  us with personal information, please contact us immediately.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">9. Disclaimer of Warranties and Limitation of Liability</h2>
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 my-6">
                  <p className="font-semibold text-yellow-800 mb-2">IMPORTANT LEGAL NOTICE</p>
                  <p className="text-yellow-700">
                    <strong>THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, 
                    EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, 
                    FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT.</strong>
                  </p>
                </div>
                <p className="mt-4">
                  <strong>Limitation of Liability:</strong> TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE SHALL NOT BE LIABLE 
                  FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR 
                  REVENUES, WHETHER INCURRED DIRECTLY OR INDIRECTLY, OR ANY LOSS OF DATA, USE, GOODWILL, OR OTHER 
                  INTANGIBLE LOSSES, RESULTING FROM:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Your use or inability to use the service</li>
                  <li>Any unauthorized access to or use of our servers and/or any personal information stored therein</li>
                  <li>Any interruption or cessation of transmission to or from our service</li>
                  <li>Any bugs, viruses, trojan horses, or the like that may be transmitted to or through our service</li>
                  <li>Any errors or omissions in any content or for any loss or damage incurred as a result of the use of 
                      any content posted, emailed, transmitted, or otherwise made available through the service</li>
                  <li>The use of QR codes generated through our service</li>
                </ul>
                <p className="mt-4">
                  <strong>User Responsibility:</strong> You are solely responsible for the content you choose to encode in 
                  QR codes. We do not monitor, review, or verify the content of QR codes generated through our service. 
                  You agree not to use our service to generate QR codes containing:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Illegal content or content that violates any laws or regulations</li>
                  <li>Malicious code, viruses, or harmful software</li>
                  <li>Content that infringes on intellectual property rights</li>
                  <li>Content that is defamatory, harassing, or otherwise harmful</li>
                </ul>
                <p className="mt-4">
                  <strong>No Endorsement:</strong> We do not endorse, support, or take responsibility for any content, 
                  products, or services linked to or referenced in QR codes generated through our service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">10. Indemnification</h2>
                <p>
                  You agree to indemnify, defend, and hold harmless QR Code Generator, its operators, employees, agents, 
                  and affiliates from and against any and all claims, damages, obligations, losses, liabilities, costs, 
                  or debt, and expenses (including but not limited to attorney's fees) arising from:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Your use of and access to the service</li>
                  <li>Your violation of any term of this Privacy Policy</li>
                  <li>Your violation of any third-party right, including without limitation any copyright, property, or 
                      privacy right</li>
                  <li>Any claim that content you generated through our service caused damage to a third party</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">11. Changes to This Privacy Policy</h2>
                <p>
                  We may update our Privacy Policy from time to time. We will notify you of any changes by posting the 
                  new Privacy Policy on this page and updating the "Last updated" date. You are advised to review this 
                  Privacy Policy periodically for any changes.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">12. Contact Information</h2>
                <p>
                  If you have any questions about this Privacy Policy, please contact us through the appropriate channels 
                  or visit our website.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">13. Acceptance of Terms</h2>
                <div className="bg-blue-50 border-l-4 border-blue-400 p-4 my-6">
                  <p className="text-blue-800">
                    <strong>By using this service, you acknowledge that you have read, understood, and agree to be bound 
                    by this Privacy Policy and all applicable laws and regulations. If you do not agree with any part of 
                    this Privacy Policy, you must not use our service.</strong>
                  </p>
                </div>
              </section>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <Link
                to="/home"
                className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PrivacyPage;
