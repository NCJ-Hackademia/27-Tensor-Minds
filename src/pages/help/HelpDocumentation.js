import React from 'react';
import { FaQuestionCircle, FaBook, FaInfoCircle, FaProjectDiagram, FaTools, FaEnvelope, FaShieldAlt } from 'react-icons/fa';

const HelpDocumentation = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-6">Help & Documentation</h1>
        <p className="text-gray-300 mb-8">
          Welcome to the Aditya-L1 CME Detection Dashboard Help Center. This section provides comprehensive guides and resources to help you effectively use our platform.
        </p>

        {/* User Guide Section */}
        <section className="mb-12">
          <div className="flex items-center mb-4">
            <FaBook className="text-blue-400 mr-2 text-xl" />
            <h2 className="text-2xl font-semibold text-white">User Guide</h2>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-medium text-white mb-4">Getting Started</h3>
            <ol className="list-decimal pl-5 space-y-3 text-gray-300">
              <li><strong>Dashboard Overview</strong>: The main dashboard displays real-time CME data and alerts.</li>
              <li><strong>Navigation</strong>: Use the sidebar to access different sections like Reports, Alerts, and Settings.</li>
              <li><strong>Data Visualization</strong>: Interactive charts show CME speed, direction, and other parameters.</li>
              <li><strong>Alerts</strong>: Configure and manage CME alert notifications.</li>
            </ol>
            
            <div className="mt-6 border-t pt-4">
              <h4 className="font-medium text-white mb-3">Screenshot Guide</h4>
              <div className="bg-gray-100 p-4 rounded-lg text-center text-gray-500">
                [Dashboard screenshot with callouts]
                <p className="mt-2 text-sm text-gray-400">Fig 1: Main Dashboard Interface</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs Section */}
        <section className="mb-12">
          <div className="flex items-center mb-4">
            <FaQuestionCircle className="text-blue-400 mr-2 text-xl" />
            <h2 className="text-2xl font-semibold text-white">Frequently Asked Questions</h2>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="space-y-6">
              <div>
                <h3 className="font-medium text-white">What is a CME (Coronal Mass Ejection)?</h3>
                <p className="mt-1 text-gray-300">A CME is a significant release of plasma and magnetic field from the solar corona, which can impact space weather and satellite operations.</p>
              </div>
              
              <div>
                <h3 className="font-medium text-white">How is CME detected?</h3>
                <p className="mt-1 text-gray-300">CMEs are detected using coronagraphs on satellites that block the bright light of the Sun to reveal the fainter corona.</p>
              </div>
              
              <div>
                <h3 className="font-medium text-white">What do Full Halo and Partial Halo mean?</h3>
                <p className="mt-1 text-gray-300">
                  - <strong>Full Halo</strong>: CME appears as a complete ring around the Sun, indicating it's moving directly toward or away from Earth.<br/>
                  - <strong>Partial Halo</strong>: CME appears as a partial ring, indicating it's moving at an angle relative to the Sun-Earth line.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Glossary Section */}
        <section className="mb-12">
          <div className="flex items-center mb-4">
            <FaInfoCircle className="text-blue-400 mr-2 text-xl" />
            <h2 className="text-2xl font-semibold text-white">Glossary</h2>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <dl className="grid md:grid-cols-2 gap-4">
              <div>
                <dt className="font-medium text-white">CME (Coronal Mass Ejection)</dt>
                <dd className="text-gray-300 mb-3">A massive burst of solar wind and magnetic fields rising above the solar corona.</dd>
                
                <dt className="font-medium text-white">Solar Wind</dt>
                <dd className="text-gray-300 mb-3">A stream of charged particles released from the upper atmosphere of the Sun.</dd>
                
                <dt className="font-medium text-white">Lagrange Point (L1)</dt>
                <dd className="text-gray-300 mb-3">A position in space where objects stay fixed relative to the Earth and Sun, ideal for solar observations.</dd>
              </div>
              <div>
                <dt className="font-medium text-white">Magnetosphere</dt>
                <dd className="text-gray-300 mb-3">The region of space surrounding Earth where the dominant magnetic field is the Earth's.</dd>
                
                <dt className="font-medium text-white">Geomagnetic Storm</dt>
                <dd className="text-gray-300 mb-3">A temporary disturbance of Earth's magnetosphere caused by solar wind shock waves.</dd>
                
                <dt className="font-medium text-white">Solar Flare</dt>
                <dd className="text-gray-300 mb-3">A sudden flash of increased brightness on the Sun, often associated with CMEs.</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* System Workflow Section */}
        <section className="mb-12">
          <div className="flex items-center mb-4">
            <FaProjectDiagram className="text-blue-400 mr-2 text-xl" />
            <h2 className="text-2xl font-semibold text-white">System Workflow</h2>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-medium text-blue-400 mb-3">Data Flow Process</h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <div className="bg-blue-100 text-blue-800 rounded-full w-8 h-8 flex items-center justify-center font-medium mr-3">1</div>
                    <span className="text-gray-300">Satellite collects solar observation data</span>
                  </div>
                  <div className="flex items-center">
                    <div className="bg-blue-100 text-blue-800 rounded-full w-8 h-8 flex items-center justify-center font-medium mr-3">2</div>
                    <span className="text-gray-300">Data is processed and analyzed</span>
                  </div>
                  <div className="flex items-center">
                    <div className="bg-blue-100 text-blue-800 rounded-full w-8 h-8 flex items-center justify-center font-medium mr-3">3</div>
                    <span className="text-gray-300">CME detection algorithms identify potential events</span>
                  </div>
                  <div className="flex items-center">
                    <div className="bg-blue-100 text-blue-800 rounded-full w-8 h-8 flex items-center justify-center font-medium mr-3">4</div>
                    <span className="text-gray-300">Alerts are generated and sent to users</span>
                  </div>
                  <div className="flex items-center">
                    <div className="bg-blue-100 text-blue-800 rounded-full w-8 h-8 flex items-center justify-center font-medium mr-3">5</div>
                    <span className="text-gray-300">Data is stored for historical analysis</span>
                  </div>
                </div>
              </div>
              <div className="bg-gray-100 p-4 rounded-lg text-center">
                [System workflow diagram]
                <p className="mt-2 text-sm text-gray-700">Fig 2: System Workflow</p>
              </div>
            </div>
          </div>
        </section>

        {/* Troubleshooting Section */}
        <section className="mb-12">
          <div className="flex items-center mb-4">
            <FaTools className="text-blue-400 mr-2 text-xl" />
            <h2 className="text-2xl font-semibold text-white">Troubleshooting</h2>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="space-y-6">
              <div>
                <h3 className="font-medium text-white">Data not loading?</h3>
                <ul className="list-disc pl-5 mt-2 space-y-1 text-gray-300">
                  <li>Check your internet connection</li>
                  <li>Refresh the page (F5 or refresh button)</li>
                  <li>Clear your browser cache</li>
                  <li>Try accessing from a different browser</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-medium text-white">Charts not updating?</h3>
                <ul className="list-disc pl-5 mt-2 space-y-1 text-gray-300">
                  <li>Ensure you have the latest data loaded</li>
                  <li>Check if there are any ongoing server maintenance</li>
                  <li>Try zooming in/out or changing the time range</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-medium text-white">Alerts not showing?</h3>
                <ul className="list-disc pl-5 mt-2 space-y-1 text-gray-300">
                  <li>Check your notification settings</li>
                  <li>Verify your email address is correct in account settings</li>
                  <li>Check your spam/junk folder for alert emails</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Support Section */}
        <section className="mb-12">
          <div className="flex items-center mb-4">
            <FaEnvelope className="text-blue-400 mr-2 text-xl" />
            <h2 className="text-2xl font-semibold text-white">Contact Support</h2>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-medium text-white mb-3">Support Channels</h3>
                <ul className="space-y-2 text-gray-300">
                  <li>📧 Email: <a href="mailto:support@astrogrid.org" className="text-blue-600 hover:underline">support@astrogrid.org</a></li>
                  <li>💬 Live Chat: Available during business hours (9 AM - 6 PM IST)</li>
                  <li>📞 Phone: +91-80-22172245 (9 AM - 5 PM IST, Mon-Fri)</li>
                </ul>
                
                <div className="mt-6">
                  <h3 className="font-medium text-white mb-3">Feedback</h3>
                  <p className="text-gray-300 mb-3">We value your feedback to improve our services.</p>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">
                    Submit Feedback
                  </button>
                </div>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-medium text-white mb-3">Support Form</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-800 mb-1">Name</label>
                    <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-800 mb-1">Email</label>
                    <input type="email" className="w-full px-3 py-2 border border-gray-300 rounded-md" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-800 mb-1">Subject</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md">
                      <option>Select a topic</option>
                      <option>Technical Issue</option>
                      <option>Feature Request</option>
                      <option>General Inquiry</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-800 mb-1">Message</label>
                    <textarea rows="4" className="w-full px-3 py-2 border border-gray-300 rounded-md"></textarea>
                  </div>
                  <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Legal & Privacy Section */}
        <section className="mb-12">
          <div className="flex items-center mb-4">
            <FaShieldAlt className="text-blue-400 mr-2 text-xl" />
            <h2 className="text-2xl font-semibold text-white">Legal & Privacy</h2>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="prose max-w-none">
              <h3 className="font-medium text-white mb-3">Data Usage Policy</h3>
              <p className="text-gray-300 mb-4">
                We are committed to protecting your privacy and handling your data in an open and transparent manner.
              </p>
              
              <h4 className="font-medium text-white mt-4 mb-2">Data Collection</h4>
              <p className="text-gray-300 mb-4">
                We collect only the necessary information required to provide our services, including account information, usage data, and system logs.
              </p>
              
              <h4 className="font-medium text-white mt-4 mb-2">Data Usage</h4>
              <p className="text-gray-300 mb-4">
                Your data is used to provide, maintain, and improve our services, communicate with you, and ensure the security of our platform.
              </p>
              
              <h4 className="font-medium text-white mt-4 mb-2">Data Sharing</h4>
              <p className="text-gray-300">
                We do not sell your personal information. Data may be shared with trusted partners only for service provision and as required by law.
              </p>
              
              <div className="mt-6 pt-4 border-t">
                <p className="text-sm text-gray-400">
                  Last updated: August 24, 2025<br/>
                  For more details, please refer to our full <a href="/privacy-policy" className="text-blue-600 hover:underline">Privacy Policy</a> and <a href="/terms" className="text-blue-600 hover:underline">Terms of Service</a>.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HelpDocumentation;
