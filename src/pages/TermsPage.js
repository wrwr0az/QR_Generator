import React from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

const TermsPage = () => {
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
            <h1 className="text-4xl font-bold text-gray-800 mb-8">Terms of Service</h1>
            <p className="text-sm text-gray-500 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

            <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">1. Acceptance of Terms</h2>
                <p>
                  By accessing and using QR Code Generator ("the Service"), you accept and agree to be bound by the terms 
                  and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
                <div className="bg-blue-50 border-l-4 border-blue-400 p-4 my-6">
                  <p className="text-blue-800">
                    <strong>By using this service, you acknowledge that you have read, understood, and agree to be bound 
                    by these Terms of Service and all applicable laws and regulations.</strong>
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">2. Description of Service</h2>
                <p>
                  QR Code Generator is a web-based service that allows users to create, customize, and manage QR codes. 
                  The service includes:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>QR code generation from text, URLs, or other data</li>
                  <li>Customization options (colors, size, error correction level)</li>
                  <li>Storage of QR code generation history</li>
                  <li>Download functionality for generated QR codes</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">3. User Accounts and Authentication</h2>
                <p>
                  To use certain features of the Service, you must create an account using Google Authentication. You agree to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Provide accurate, current, and complete information during registration</li>
                  <li>Maintain and promptly update your account information</li>
                  <li>Maintain the security of your account</li>
                  <li>Accept responsibility for all activities that occur under your account</li>
                  <li>Notify us immediately of any unauthorized use of your account</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">4. Acceptable Use</h2>
                <p>You agree to use the Service only for lawful purposes and in accordance with these Terms. You agree NOT to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Use the Service to generate QR codes containing illegal, harmful, or malicious content</li>
                  <li>Generate QR codes that violate any laws, regulations, or third-party rights</li>
                  <li>Use the Service to distribute malware, viruses, or other harmful code</li>
                  <li>Generate QR codes that infringe on intellectual property rights</li>
                  <li>Use the Service for spam, phishing, or other fraudulent activities</li>
                  <li>Attempt to gain unauthorized access to the Service or its related systems</li>
                  <li>Interfere with or disrupt the Service or servers connected to the Service</li>
                  <li>Use automated systems (bots, scrapers) to access the Service without permission</li>
                  <li>Reverse engineer, decompile, or disassemble any part of the Service</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">5. User Content and Responsibility</h2>
                <p>
                  You are solely responsible for all content you generate through the Service, including the text, URLs, or 
                  data encoded in QR codes. You represent and warrant that:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>You have the right to use and encode the content in QR codes</li>
                  <li>Your content does not violate any laws or regulations</li>
                  <li>Your content does not infringe on any third-party rights</li>
                  <li>Your content is not defamatory, harassing, or harmful</li>
                </ul>
                <p className="mt-4">
                  <strong>We do not monitor, review, or verify the content of QR codes generated through our Service.</strong> 
                  We are not responsible for any consequences resulting from the use of QR codes you generate.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">6. Intellectual Property</h2>
                <p>
                  The Service, including its original content, features, and functionality, is owned by QR Code Generator 
                  and is protected by international copyright, trademark, patent, trade secret, and other intellectual 
                  property laws.
                </p>
                <p className="mt-4">
                  You retain ownership of the content you generate through the Service. However, by using the Service, 
                  you grant us a limited, non-exclusive license to store and process your content solely for the purpose 
                  of providing the Service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">7. Service Availability and Modifications</h2>
                <p>
                  We reserve the right to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Modify, suspend, or discontinue the Service at any time without notice</li>
                  <li>Change, update, or remove features of the Service</li>
                  <li>Impose limits on certain features or restrict access to parts of the Service</li>
                  <li>Terminate or suspend your access to the Service for violation of these Terms</li>
                </ul>
                <p className="mt-4">
                  We do not guarantee that the Service will be available at all times or that it will be error-free. 
                  The Service may be unavailable due to maintenance, updates, or other reasons.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">8. Disclaimer of Warranties</h2>
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 my-6">
                  <p className="font-semibold text-yellow-800 mb-2">IMPORTANT LEGAL NOTICE</p>
                  <p className="text-yellow-700">
                    <strong>THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, 
                    EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, 
                    FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT.</strong>
                  </p>
                </div>
                <p className="mt-4">
                  We do not warrant that:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>The Service will meet your requirements or expectations</li>
                  <li>The Service will be uninterrupted, timely, secure, or error-free</li>
                  <li>The results obtained from using the Service will be accurate or reliable</li>
                  <li>Any errors in the Service will be corrected</li>
                  <li>QR codes generated through the Service will function correctly in all circumstances</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">9. Limitation of Liability</h2>
                <p>
                  <strong>TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, 
                  SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES, WHETHER INCURRED 
                  DIRECTLY OR INDIRECTLY, OR ANY LOSS OF DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES, RESULTING FROM:</strong>
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Your use or inability to use the Service</li>
                  <li>Any unauthorized access to or use of our servers and/or any personal information stored therein</li>
                  <li>Any interruption or cessation of transmission to or from our Service</li>
                  <li>Any bugs, viruses, trojan horses, or the like that may be transmitted to or through our Service</li>
                  <li>Any errors or omissions in any content or for any loss or damage incurred as a result of the use of 
                      any content posted, emailed, transmitted, or otherwise made available through the Service</li>
                  <li>The use of QR codes generated through our Service</li>
                  <li>Any damage or loss caused by scanning QR codes generated through our Service</li>
                </ul>
                <p className="mt-4">
                  <strong>Our total liability to you for all claims arising from or related to the use of the Service 
                  shall not exceed the amount you paid us (if any) in the twelve (12) months preceding the claim, or 
                  $100, whichever is greater.</strong>
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">10. Indemnification</h2>
                <p>
                  You agree to defend, indemnify, and hold harmless QR Code Generator, its operators, employees, agents, 
                  and affiliates from and against any and all claims, damages, obligations, losses, liabilities, costs, 
                  or debt, and expenses (including but not limited to attorney's fees) arising from:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Your use of and access to the Service</li>
                  <li>Your violation of any term of these Terms of Service</li>
                  <li>Your violation of any third-party right, including without limitation any copyright, property, or 
                      privacy right</li>
                  <li>Any claim that content you generated through our Service caused damage to a third party</li>
                  <li>Any claim arising from the use of QR codes you generated through our Service</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">11. Termination</h2>
                <p>
                  We may terminate or suspend your account and access to the Service immediately, without prior notice or 
                  liability, for any reason, including without limitation if you breach these Terms of Service.
                </p>
                <p className="mt-4">
                  Upon termination, your right to use the Service will immediately cease. If you wish to terminate your 
                  account, you may simply discontinue using the Service or contact us to request account deletion.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">12. Governing Law</h2>
                <p>
                  These Terms of Service shall be governed by and construed in accordance with applicable laws, without 
                  regard to its conflict of law provisions. Any disputes arising from these Terms or the Service shall 
                  be resolved in the appropriate courts.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">13. Changes to Terms</h2>
                <p>
                  We reserve the right, at our sole discretion, to modify or replace these Terms of Service at any time. 
                  If a revision is material, we will try to provide at least 30 days notice prior to any new terms taking 
                  effect.
                </p>
                <p className="mt-4">
                  What constitutes a material change will be determined at our sole discretion. By continuing to access or 
                  use our Service after those revisions become effective, you agree to be bound by the revised terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">14. Severability</h2>
                <p>
                  If any provision of these Terms of Service is held to be invalid or unenforceable by a court, the 
                  remaining provisions of these Terms will remain in effect. These Terms constitute the entire agreement 
                  between us regarding our Service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">15. Contact Information</h2>
                <p>
                  If you have any questions about these Terms of Service, please contact us through the appropriate 
                  channels or visit our website.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">16. Acknowledgment</h2>
                <div className="bg-blue-50 border-l-4 border-blue-400 p-4 my-6">
                  <p className="text-blue-800">
                    <strong>BY USING THE SERVICE, YOU ACKNOWLEDGE THAT YOU HAVE READ THESE TERMS OF SERVICE, UNDERSTAND 
                    THEM, AND AGREE TO BE BOUND BY THEM. IF YOU DO NOT AGREE TO THESE TERMS, YOU MUST NOT USE THE SERVICE.</strong>
                  </p>
                </div>
              </section>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200 flex gap-4">
              <Link
                to="/privacy"
                className="inline-block px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                View Privacy Policy
              </Link>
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

export default TermsPage;
