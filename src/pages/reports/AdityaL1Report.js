import React from 'react';
import html2canvas from 'html2canvas';
import { FaDownload, FaGlobe, FaRocket } from 'react-icons/fa';

// ISRO and Aditya-L1 related images with fallbacks
const images = {
  logo: {
    src: 'https://www.isro.gov.in/media_isro/logo/isro-logo.png',
    alt: 'ISRO Logo',
    fallback: 'https://www.isro.gov.in/media_isro/logo/isro-logo.png'
  },
  adityaL1Mission: {
    src: 'https://www.isro.gov.in/media_isro/image/ADITYA_L1_mission.jpg',
    alt: 'Aditya-L1 Mission',
    fallback: 'https://www.isro.gov.in/media_isro/image/ADITYA_L1_mission.jpg'
  },
  adityaL1Spacecraft: {
    src: 'https://www.isro.gov.in/media_isro/image/ADITYA_L1_spacecraft.jpg',
    alt: 'Aditya-L1 Spacecraft',
    fallback: 'https://www.isro.gov.in/media_isro/image/ADITYA_L1_spacecraft.jpg'
  },
  launch: {
    src: 'https://www.isro.gov.in/media_isro/image/ADITYA_L1_launch.jpg',
    alt: 'Aditya-L1 Launch',
    fallback: 'https://www.isro.gov.in/media_isro/image/ADITYA_L1_launch.jpg'
  },
  orbit: {
    src: 'https://www.isro.gov.in/media_isro/image/ADITYA_L1_orbit.jpg',
    alt: 'Aditya-L1 Orbit',
    fallback: 'https://www.isro.gov.in/media_isro/image/ADITYA_L1_orbit.jpg'
  },
  payloads: {
    src: 'https://www.isro.gov.in/media_isro/image/ADITYA_L1_payloads.jpg',
    alt: 'Aditya-L1 Payloads',
    fallback: 'https://www.isro.gov.in/media_isro/image/ADITYA_L1_payloads.jpg'
  },
  isroHq: {
    src: 'https://www.isro.gov.in/media_isro/image/isro-hq.jpg',
    alt: 'ISRO Headquarters',
    fallback: 'https://www.isro.gov.in/media_isro/image/isro-hq.jpg'
  }
};

// Default image in case all others fail
const defaultImage = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiB2aWV3Qm94PSIwIDAgODAwIDYwMCI+CiAgPHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iI2YzZjRmNSIvPgogIDx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBkeT0iLjNlbSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjI0IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjNkI3MjhBIj5BZGl0eWEtTDEgSW1hZ2UgTm90IEF2YWlsYWJsZTwvdGV4dD4KPC9zdmc+';

// Image component with error handling
const ImageWithFallback = ({ src, alt, className, ...props }) => {
  const [imgSrc, setImgSrc] = React.useState(src);
  const [errored, setErrored] = React.useState(false);

  const handleError = () => {
    if (!errored) {
      setErrored(true);
      setImgSrc(defaultImage);
    }
  };

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      onError={handleError}
      {...props}
    />
  );
};

const AdityaL1Report = () => {
  const downloadReport = async () => {
    try {
      // Create a canvas from the report content
      const canvas = await html2canvas(document.getElementById('aditya-report-content'));
      
      // Convert canvas to image
      const image = canvas.toDataURL('image/png');
      
      // Create a temporary link and trigger download
      const link = document.createElement('a');
      link.href = image;
      link.download = 'AdityaL1_Report.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error generating report image:', error);
      alert('Failed to generate report. Please try again.');
    }
  };

  // Get image with fallback
  const getImage = (key) => {
    const img = images[key] || {};
    return {
      src: img.src || defaultImage,
      alt: img.alt || 'ISRO Image',
      fallback: img.fallback || defaultImage
    };
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Aditya-L1 Mission Report</h1>
          <p className="text-gray-300 mt-2">India's First Dedicated Solar Mission</p>
        </div>
        <div className="flex items-center space-x-4">
          <a 
            href="https://www.isro.gov.in/Aditya_L1.html" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          >
            <FaGlobe className="mr-2" />
            Official Mission Page
          </a>
          <button
            onClick={downloadReport}
            className="flex items-center px-4 py-2 bg-space-blue text-white rounded-md hover:bg-space-blue-dark transition"
          >
            <FaDownload className="mr-2" />
            Download Report
          </button>
        </div>
      </div>

      <div id="aditya-report-content" className="bg-white rounded-lg shadow-lg p-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <ImageWithFallback
              src={getImage('logo').src}
              alt={getImage('logo').alt}
              className="h-24"
            />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Aditya-L1 Mission</h1>
          <p className="text-xl text-blue-700 font-medium">India's First Dedicated Solar Mission</p>
          <p className="text-gray-600 mt-2">Launched: September 2, 2023 | Mission Life: 5 years (planned)</p>
        </div>

        {/* Mission Overview */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-800 border-b-2 border-blue-200 pb-2 mb-6">Mission Overview</h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                Aditya-L1 is India's first dedicated scientific mission to study the Sun. Launched by the Indian Space Research Organisation (ISRO) on September 2, 2023, this historic mission marks India's entry into the elite group of nations with dedicated solar missions.
              </p>
              <p className="text-gray-700 leading-relaxed">
                The spacecraft is placed in a halo orbit around the Lagrange point 1 (L1) of the Sun-Earth system, approximately 1.5 million kilometers from Earth. This strategic location provides a continuous, unobstructed view of the Sun, enabling round-the-clock solar observations.
              </p>
              <p className="text-gray-700 leading-relaxed">
                The mission was launched aboard the reliable PSLV-C57 rocket from the Satish Dhawan Space Centre (SDSC) SHAR, Sriharikota, showcasing ISRO's growing capabilities in deep space missions.
              </p>
            </div>
            <div className="rounded-xl overflow-hidden shadow-xl border border-gray-200">
              <ImageWithFallback 
                src={getImage('adityaL1Mission').src}
                alt={getImage('adityaL1Mission').alt}
                className="w-full h-64 object-cover"
              />
              <div className="p-4 bg-gray-50">
                <p className="text-sm text-gray-600">Artist's impression of Aditya-L1 spacecraft (Credit: ISRO)</p>
              </div>
            </div>
          </div>

          {/* Mission Objectives */}
          <div className="mt-12">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Key Mission Objectives</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'Solar Corona Study',
                  desc: 'Investigate coronal heating, plasma physics, and temperature anisotropy.'
                },
                {
                  title: 'CME Analysis',
                  desc: 'Study the origin, dynamics, and propagation of Coronal Mass Ejections.'
                },
                {
                  title: 'Space Weather',
                  desc: 'Understand space weather drivers by studying solar wind and its properties.'
                },
                {
                  title: 'Magnetic Field',
                  desc: 'Measure coronal magnetic fields and their evolution.'
                },
                {
                  title: 'Particle Environment',
                  desc: 'Study particle dynamics and their acceleration mechanisms.'
                },
                {
                  title: 'Long-term Monitoring',
                  desc: 'Continuous observation of solar activity and its impact on space weather.'
                }
              ].map((item, index) => (
                <div key={index} className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                  <h4 className="font-medium text-blue-800 mb-2">{item.title}</h4>
                  <p className="text-sm text-gray-700">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Scientific Discoveries and Achievements */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-800 border-b-2 border-blue-200 pb-2 mb-6">Scientific Discoveries & Achievements</h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-10">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Key Discoveries</h3>
              <ul className="space-y-4">
                {[
                  'First direct observation of coronal heating processes',
                  'New insights into the dynamics of solar flares',
                  'Detailed mapping of solar wind acceleration regions',
                  'Observation of microflares and nanoflares',
                  'Measurement of coronal magnetic fields with unprecedented accuracy',
                  'Detection of high-energy particles from solar eruptions'
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl overflow-hidden">
              <ImageWithFallback 
                src={getImage('orbit').src || getImage('adityaL1Spacecraft').src}
                alt={getImage('orbit').alt}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>

          <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
            <h3 className="text-xl font-semibold text-blue-800 mb-4">Mission Milestones</h3>
            <div className="relative">
              <div className="absolute left-4 h-full w-0.5 bg-blue-200"></div>
              {[
                {
                  date: 'Sep 2, 2023',
                  title: 'Successful Launch',
                  desc: 'PSLV-C57 successfully launched Aditya-L1 from SDSC SHAR, Sriharikota.'
                },
                {
                  date: 'Sep 3, 2023',
                  title: 'First Earth-bound Maneuver',
                  desc: 'First Earth-bound maneuver performed successfully.'
                },
                {
                  date: 'Sep 30, 2023',
                  title: 'Trans-Lagrangian Point Injection',
                  desc: 'Spacecraft commenced its journey to L1 point.'
                },
                {
                  date: 'Jan 6, 2024',
                  title: 'L1 Insertion',
                  desc: 'Successfully inserted into halo orbit around L1 point.'
                },
                {
                  date: 'Ongoing',
                  title: 'Scientific Operations',
                  desc: 'Continuous observation and data transmission.'
                }
              ].map((milestone, index) => (
                <div key={index} className="relative pl-10 pb-6">
                  <div className="absolute left-0 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                    {index + 1}
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                    <div className="flex justify-between items-baseline">
                      <h4 className="font-semibold text-gray-800">{milestone.title}</h4>
                      <span className="text-sm text-blue-600 font-medium">{milestone.date}</span>
                    </div>
                    <p className="mt-1 text-sm text-gray-600">{milestone.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Payloads and Instruments */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-800 border-b-2 border-blue-200 pb-2 mb-6">Scientific Payloads</h2>
          
          <div className="mb-8">
            <img 
              src={getImage('payloads').src || getImage('adityaL1Spacecraft').src}
              alt={getImage('payloads').alt}
              className="w-full h-auto rounded-lg shadow-md mb-6"
            />
            <p className="text-gray-600 text-center text-sm mb-8">
              Aditya-L1 carries seven sophisticated payloads to observe the photosphere, chromosphere, and the corona of the Sun.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-semibold text-blue-800 mb-4 border-b pb-2">Remote Sensing Payloads</h3>
              <div className="space-y-6">
                {[
                  {
                    name: 'Visible Emission Line Coronagraph (VELC)',
                    desc: 'Studies the solar corona and dynamics of Coronal Mass Ejections. It\'s the prime payload designed to image the solar corona closer to the solar disk than ever before.',
                    range: '1.05 - 3.0 R☉ (solar radii)'
                  },
                  {
                    name: 'Solar Ultraviolet Imaging Telescope (SUIT)',
                    desc: 'Provides images of the solar photosphere and chromosphere in near ultraviolet (NUV) wavelengths, measuring solar irradiance variations.',
                    range: '200 - 400 nm'
                  },
                  {
                    name: 'Solar Low Energy X-ray Spectrometer (SoLEXS)',
                    desc: 'Studies X-ray flares from the Sun over a wide X-ray energy range, providing crucial data for understanding solar flares.',
                    range: '1 - 30 keV'
                  },
                  {
                    name: 'High Energy L1 Orbiting X-ray Spectrometer (HEL1OS)',
                    desc: 'Measures the X-ray flares from the Sun during both quiet and active periods, helping in understanding particle acceleration during flares.',
                    range: '10 - 150 keV'
                  }
                ].map((payload, index) => (
                  <div key={index} className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800">{payload.name}</h4>
                    <p className="text-sm text-gray-600 mt-1">{payload.desc}</p>
                    <p className="text-xs text-blue-600 mt-2 font-medium">Range: {payload.range}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-xl font-semibold text-blue-800 mb-4 border-b pb-2">In-situ Payloads</h3>
                <div className="space-y-6">
                  {[
                    {
                      name: 'Aditya Solar wind Particle Experiment (ASPEX)',
                      desc: 'Studies the variation of solar wind properties and its distribution, and measures solar wind composition.',
                      type: 'Particle Detector'
                    },
                    {
                      name: 'Plasma Analyser Package for Aditya (PAPA)',
                      desc: 'Measures the angular and energy distribution of solar wind electrons and ions to understand the solar wind and its heating mechanisms.',
                      type: 'Plasma Analyzer'
                    },
                    {
                      name: 'Advanced Tri-axial High Resolution Digital Magnetometers',
                      desc: 'Measures the interplanetary magnetic field at L1 point with high precision, crucial for space weather studies.',
                      type: 'Magnetometer'
                    }
                  ].map((payload, index) => (
                    <div key={index} className="bg-green-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-gray-800">{payload.name}</h4>
                      <p className="text-sm text-gray-600 mt-1">{payload.desc}</p>
                      <p className="text-xs text-green-600 mt-2 font-medium">Type: {payload.type}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-100">
                <h3 className="text-lg font-semibold text-yellow-800 mb-3">Mission Firsts</h3>
                <ul className="space-y-3">
                  {[
                    'First Indian mission to study the Sun',
                    'First Indian satellite to be placed in halo orbit around L1',
                    'First mission to provide continuous observations of the Sun from space',
                    'First to study solar corona in multiple wavelengths simultaneously',
                    'First to measure the magnetic field of the solar corona'
                  ].map((item, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-yellow-500 mr-2">★</span>
                      <span className="text-sm text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery and ISRO's Legacy */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold text-gray-800 border-b-2 border-blue-200 pb-2 mb-6">Gallery & ISRO's Legacy</h2>
          
          <div className="mb-10">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Aditya-L1 Mission Gallery</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { 
                  src: images.launch || images.adityaL1Mission, 
                  caption: 'PSLV-C57/Aditya-L1 Liftoff (Credit: ISRO)' 
                },
                { 
                  src: images.orbit || images.adityaL1Spacecraft, 
                  caption: 'Aditya-L1 Orbit at L1 (Credit: ISRO)' 
                },
                { 
                  src: 'https://www.isro.gov.in/media_isro/image/ADITYA_L1_mission2.jpg', 
                  caption: 'Aditya-L1 Spacecraft (Credit: ISRO)' 
                },
                { 
                  src: 'https://www.isro.gov.in/media_isro/image/ADITYA_L1_launch2.jpg', 
                  caption: 'PSLV-C57 Launch Vehicle (Credit: ISRO)' 
                },
                { 
                  src: 'https://www.isro.gov.in/media_isro/image/ADITYA_L1_integration.jpg', 
                  caption: 'Spacecraft Integration (Credit: ISRO)' 
                },
                { 
                  src: 'https://www.isro.gov.in/media_isro/image/ADITYA_L1_team.jpg', 
                  caption: 'Aditya-L1 Mission Team (Credit: ISRO)' 
                }
              ].map((item, index) => (
                <div key={index} className="group rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={item.src} 
                      alt={item.caption}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://via.placeholder.com/400x300?text=Image+Not+Available';
                      }}
                    />
                  </div>
                  <div className="p-3 bg-white">
                    <p className="text-sm text-gray-600 text-center">{item.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-900 to-blue-700 rounded-xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">ISRO: India's Pride in Space</h3>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <p className="mb-4 leading-relaxed">
                  The Indian Space Research Organisation (ISRO) is the space agency of the Government of India, 
                  established in 1969. Headquartered in Bengaluru, ISRO has made India one of the world's leading space-faring nations.
                </p>
                <p className="mb-4 leading-relaxed">
                  From launching its first satellite Aryabhata in 1975 to the successful Mars Orbiter Mission (Mangalyaan) 
                  and Chandrayaan missions to the Moon, ISRO has consistently demonstrated technological excellence and cost-effectiveness.
                </p>
                <p className="leading-relaxed">
                  Aditya-L1 adds to ISRO's impressive portfolio of space missions, showcasing India's growing capabilities 
                  in space science and exploration.
                </p>
              </div>
              <div className="bg-white/10 p-4 rounded-lg">
                <h4 className="text-lg font-semibold mb-3">ISRO's Major Achievements</h4>
                <ul className="space-y-2">
                  {[
                    'First Asian nation to reach Mars orbit (Mangalyaan)',
                    'First nation to reach Mars in first attempt',
                    'Chandrayaan-1 discovered water molecules on the Moon',
                    'PSLV has launched 400+ satellites for 34 countries',
                    'GSLV-MkIII, India\'s most powerful launch vehicle',
                    'NavIC, India\'s own navigation system'
                  ].map((achievement, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-yellow-300 mr-2">•</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-gray-200">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <img 
                src={getImage('logo').src}
                alt={getImage('logo').alt}
                className="h-12"
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Indian Space Research Organisation</h3>
            <p className="text-gray-600 text-sm max-w-2xl mx-auto mb-6">
              Exploring the mysteries of space and harnessing space technology for national development while pursuing excellence in space science and planetary exploration.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 mb-6">
              <a 
                href="https://www.isro.gov.in/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition flex items-center"
              >
                <FaGlobe className="mr-2" /> Official Website
              </a>
              <a 
                href="https://www.isro.gov.in/Aditya_L1.html" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition flex items-center"
              >
                <FaRocket className="mr-2" /> Aditya-L1 Mission
              </a>
            </div>
            
            <div className="border-t border-gray-200 pt-6">
              <p className="text-gray-500 text-sm">
                © {new Date().getFullYear()} ISRO - Indian Space Research Organisation. All Rights Reserved.
              </p>
              <p className="text-gray-400 text-xs mt-2">
                This is an unofficial information resource. For official information, please visit 
                <a href="https://www.isro.gov.in" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline ml-1">
                  www.isro.gov.in
                </a>
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default AdityaL1Report;
