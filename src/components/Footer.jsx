export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#141629] to-[#1c1f3a] text-white pt-20">
      
      {/* Top Footer */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* Contact Us */}
        <div>
          <h3 className="text-xl font-bold text-orange-500 mb-6">
            Contact Us
          </h3>
          <ul className="space-y-4 text-gray-300">
            <li className="flex items-start gap-3">
              <span className="text-pink-400">📍</span>
              <span>Chunar, Mirzapur<br />Uttar Pradesh – 231304</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-pink-400">📞</span>
              <span>+91-8303319119</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-pink-400">✉️</span>
              <span>HOD- Mr. Pushpinder Tiwari</span>
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold text-orange-500 mb-6">
            Quick Links
          </h3>
          <ul className="space-y-3 text-gray-300">
            <li className="hover:text-orange-400 cursor-pointer">Admissions</li>
            <li className="hover:text-orange-400 cursor-pointer">Facilities</li>
            <li className="hover:text-orange-400 cursor-pointer">Gallery</li>
            <li className="hover:text-orange-400 cursor-pointer">About Us</li>
          </ul>
        </div>

        {/* Courses */}
        <div>
          <h3 className="text-xl font-bold text-orange-500 mb-6">
            Courses
          </h3>
          <ul className="space-y-3 text-gray-300">
            <li  className="hover:text-orange-400 cursor-pointer">Civil Engineering</li>
            <li  className="hover:text-orange-400 cursor-pointer">Mechanical Engineering</li>
            <li className="hover:text-orange-400 cursor-pointer">Electrical Engineering</li>
            <li className="hover:text-orange-400 cursor-pointer">Computer Science</li>
          </ul>
        </div>

        {/* Important Links */}
        <div>
          <h3 className="text-xl font-bold text-orange-500 mb-6">
            Important Links
          </h3>
          <ul className="space-y-3 text-gray-300">
            <li className="hover:text-orange-400 cursor-pointer">AICTE</li>
            <li className="hover:text-orange-400 cursor-pointer">BTEUP</li>
            <li className="hover:text-orange-400 cursor-pointer">JEECUP</li>
            <li className="hover:text-orange-400 cursor-pointer">
              Alumni Network
            </li>
          </ul>
        </div>

      </div>

      {/* Divider */}
      <div className="border-t border-white/10 mt-16"></div>

      {/* Bottom Footer */}
      <div className="text-center py-6 text-gray-400 text-sm">
        © 2026 Government Polytechnic Chunar, Mirzapur. All Rights Reserved.
      </div>
    </footer>
  );
}
