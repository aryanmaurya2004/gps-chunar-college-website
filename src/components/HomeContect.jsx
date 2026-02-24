import Footer from "./Footer";
import Cards from "./gallary-img";
import Navbar from "./Navbar";

const HomeContect = () => {
  return (
    <>
    <Navbar/>
    <div className="pt-24">

      {/* ================= HERO SECTION ================= */}
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1e3a8a] via-[#1e40af] to-[#4863ae] overflow-hidden">
      
      {/* background wave */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-white/5 rounded-t-[100%]" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl">
        
        {/* badge */}
        <div className="inline-block px-6 py-2 mb-6 rounded-full bg-white/20 text-white text-sm tracking-widest">
          ESTABLISHED 1986 • GOVT. OF UTTAR PRADESH
        </div>

        {/* heading */}
        <h1 className="text-white text-4xl md:text-6xl font-extrabold leading-tight">
          Welcome to <br />
          <span className="block mt-2">GPC Chunar, Mirzapur</span>
        </h1>

        {/* subtitle */}
        <p className="mt-6 text-lg text-white/90">
          Shaping Future Engineers Through Excellence in Technical Education
        </p>

        {/* buttons */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 rounded-full bg-orange-500 text-white font-semibold hover:bg-orange-600 transition shadow-lg">
            Apply Now
          </button>
          <button className="px-8 py-4 rounded-full border-2 border-white text-white font-semibold hover:bg-white hover:text-blue-900 transition">
            Explore More
          </button>      
        </div>

      </div>   
      

      <div className=" animation: spin 1s linear infinite">
     <svg className="text-green-500 absolute bottom-5 right-6" xmlns="http://www.w3.org/2000/svg" width="100" height="100" fill="currentColor" class="bi bi-whatsapp" viewBox="0 0 16 16">
  <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/>
</svg>
</div>
    </section>


      {/* ================= STATS SECTION ================= */}
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Card 1 */}
          <div className="  bg-gradient-to-l from-blue-100 to-indigo-400 rounded-2xl p-10 text-center">
            <h2 className="text-5xl font-extrabold text-[#6b6fd6]">35+</h2>
            <p className="mt-4 text-lg font-semibold text-gray-900">
              Years of Excellence
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-gradient-to-t from-blue-100 to-indigo-400 rounded-2xl p-10 text-center">
            <h2 className="text-5xl font-extrabold text-[#6a6fdc]">2000+</h2>
            <p className="mt-4 text-lg font-semibold text-gray-900">
              Students Enrolled
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-gradient-to-r from-blue-100 to-indigo-400 rounded-2xl p-10 text-center">
            <h2 className="text-5xl font-extrabold text-[#6a6fdc]">95%</h2>
            <p className="mt-4 text-lg font-semibold text-gray-900">
              Placement Rate
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-gradient-to-b from-blue-100 to-indigo-400 rounded-2xl p-10 text-center">
            <h2 className="text-5xl font-extrabold text-[#6a6fdc]">50+</h2>
            <p className="mt-4 text-lg font-semibold text-gray-900">
              Expert Faculty
            </p>
          </div>

        </div>
      </div>
    </section>


      {/* ================= PRINCIPAL MESSAGE ================= */}
  
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
      
          <div className="relative w-full max-w-md">
            <div className="absolute top-6 left-6 w-full h-full rounded-[2.5rem] bg-[#6c82e6]" />
          
            
            <div className="relative w-full h-[450px]relativ rounded-[2.5rem] bg-[#7a6ec9]">
              <img className=" w-full h-[450px] rounded-3xl" src="/src/assets/hod.png" alt=""  />
            </div>

            
          </div>
          <div>
            <h2 className="text-4xl font-extrabold text-[#003b73]">
              Principal's Message
            </h2>

            <h4 className="mt-4 text-xl font-bold text-orange-500">
              Mr. Pushpinder Tiwari
            </h4>

            <p className="mt-6 text-gray-700 leading-relaxed">
              Welcome to Government Polytechnic Chunar, Mirzapur! It is my
              privilege to serve as the Principal of this esteemed institution
              that has been a beacon of technical education for over three
              decades.
            </p>

            <p className="mt-5 text-gray-700 leading-relaxed">
              At GPC Chunar, we are committed to nurturing the next generation
              of skilled engineers and technicians. Our state-of-the-art
              facilities, experienced faculty, and industry-aligned curriculum
              ensure that our students are well-prepared for the challenges of
              tomorrow.
            </p>

            <p className="mt-5 text-gray-700 leading-relaxed">
              We believe in holistic development, combining academic excellence
              with practical skills, ethical values, and innovation. Join us in
              this journey of transformation and excellence.
            </p>

            <p className="mt-8 font-mono text-lg text-gray-900">
              – Mr. Pushpinder Tiwari
            </p>
          </div>

        </div>
      </div>
    </section>

      {/* ================= FACILITIES ================= */}
    <section className="py-24 bg-gradient-to-br from-[#eef2f9] to-[#e3eaf4]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#6a6fdc]">
            World-Class Facilities
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            Everything you need for a complete learning experience
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
  {[
    {
      title: "Student Information",
      desc: "Comprehensive student portal with all academic records, attendance, and performance tracking",
      bg: "from-indigo-500 to-purple-500",
      icon: "👥",
    },
    {
      title: "Admissions",
      desc: "Streamlined admission process with online applications and transparent selection criteria",
      bg: "from-pink-400 to-purple-500",
      icon: "🎓",
    },
    {
      title: "Infrastructure",
      desc: "Modern buildings with smart classrooms, advanced labs, and comfortable learning spaces",
      bg: "from-sky-400 to-cyan-400",
      icon: "🏢",
    },
    {
      title: "Academic Support",
      desc: "Dedicated mentorship programs and academic counseling for student success",
      bg: "from-orange-400 to-yellow-400",
      icon: "🤝",
    }, {
      title: "Sport Facility",
      desc: "Transparent examination system with online results and fair evaluation process",
      bg: "from-orange-500 to-green-500",
      icon: "🎥",
    },
    {
      title: "Exam Controlar",
      desc: "Streamlined admission process with online applications and transparent selection criteria",
      bg: "from-pink-400 to-black-500",
      icon: "📑",
    },
    {
      title: "Library",
      desc: "Digital and physical library with 10,000+ books, journals, and e-resources",
      bg: "from-sky-400 to-yellow-400",
      icon: "📚",
    },
    {
      title: "Labotary",
      desc: "Advanced labs for practical training in mechanical, electrical, civil, and computer engineering",
      bg: "from-green-400 to-aqua-400",
      icon: "🛋️",
    },
  ].map((item, index) => (
    <div
      key={index}
      className="group bg-white rounded-3xl p-8 text-center
                 transition-all duration-300
                 hover:-translate-y-2 hover:shadow-2xl"
    >
      {/* ICON */}
      <div
        className={`w-16 h-16 mx-auto mb-6 rounded-2xl
                    flex items-center justify-center text-2xl text-white
                    bg-gradient-to-br ${item.bg}
                    transform transition-transform duration-700
                    group-hover:rotate-y-180`}
      >
        {item.icon}
      </div>

      <h3 className="text-xl font-bold text-gray-900">
        {item.title}
      </h3>

      <p className="mt-4 text-gray-600 text-sm leading-relaxed">
        {item.desc}
      </p>
    </div>
  ))}
</div>

      </div>
    </section>

    {/* ==========choosce card======== */}

    <section className="bg-[#004f87] py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-center text-4xl md:text-5xl font-extrabold text-orange-500 mb-16">
          Why Students Choose GPC Chunar?
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

          {/* Card 1 */}
          <div className="bg-[#1b5f93] rounded-3xl p-8  hover:cursor-pointer hover:border border-orange-500">
            <h3 className="text-xl font-bold text-orange-400 mb-4">
              Industry Connect
            </h3>
            <p className="text-white/80 leading-relaxed">
              Strong partnerships with leading companies ensuring excellent
              placement opportunities and industrial training programs
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-[#1b5f93] rounded-3xl p-8 hover:cursor-pointer hover:border border-orange-500">
            <h3 className="text-xl font-bold text-orange-400 mb-4">
              Expert Faculty
            </h3>
            <p className="text-white/80 leading-relaxed">
              Highly qualified and experienced teachers dedicated to providing
              quality education and mentorship
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-[#1b5f93] rounded-3xl p-8  hover:cursor-pointer hover:border border-orange-500">
            <h3 className="text-xl font-bold text-orange-400 mb-4 ">
              Modern Curriculum
            </h3>
            <p className="text-white/80 leading-relaxed">
              Updated syllabus aligned with industry requirements and latest
              technological advancements
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-[#1b5f93] rounded-3xl p-8  hover:cursor-pointer hover:border border-orange-500">
            <h3 className="text-xl font-bold text-orange-400 mb-4">
              Affordable Education
            </h3>
            <p className="text-white/80 leading-relaxed">
              Government-subsidized fees making quality technical education
              accessible to all deserving students
            </p>
          </div>

          {/* Card 5 */}
          <div className="bg-[#1b5f93] rounded-3xl p-8  hover:cursor-pointer hover:border border-orange-500">
            <h3 className="text-xl font-bold text-orange-400 mb-4">
              Campus Life
            </h3>
            <p className="text-white/80 leading-relaxed">
              Vibrant student community with cultural activities, technical
              fests, and personality development programs
            </p>
          </div>

          {/* Card 6 */}
          <div className="bg-[#1b5f93] rounded-3xl p-8  hover:cursor-pointer hover:border border-orange-500">
            <h3 className="text-xl font-bold text-orange-400 mb-4">
              Career Growth
            </h3>
            <p className="text-white/80 leading-relaxed">
              Comprehensive training and development programs preparing
              students for successful careers in engineering
            </p>
          </div>

        </div>
      </div>
    </section>
    {/* =============== photo gallrey================= */}

    <Cards/>

 




    {/* =============== advantage=============== */}

    <section className="py-24 bg-gradient-to-t from-blue-400  to-orange-400">
      
      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-5xl font-extrabold text-indigo-500">
          The GPC Advantages
        </h2>
        <p className="mt-4 text-gray-600 text-lg">
          What makes us stand out in technical education
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 px-6">
        
        {/* Card 1 */}
        <div className="bg-white rounded-3xl p-10 text-center shadow-lg transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl">
          <h1 className="text-7xl font-extrabold text-pink-400 mb-6">01</h1>
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Recognized Programs
          </h3>
          <p className="text-gray-600 leading-relaxed">
            All diploma programs are AICTE approved and recognized by the
            Government of Uttar Pradesh
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-3xl p-10 text-center shadow-lg transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl">
          <h1 className="text-7xl font-extrabold text-pink-400 mb-6">02</h1>
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Experienced Faculty
          </h3>
          <p className="text-gray-600 leading-relaxed">
            Teachers with decades of teaching experience and industry exposure
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-3xl p-10 text-center shadow-lg transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl">
          <h1 className="text-7xl font-extrabold text-pink-400 mb-6">03</h1>
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Modern Labs
          </h3>
          <p className="text-gray-600 leading-relaxed">
            State-of-the-art laboratories equipped with latest tools and
            technology
          </p>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-3xl p-10 text-center shadow-lg transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl">
          <h1 className="text-7xl font-extrabold text-pink-400 mb-6">04</h1>
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Placement Cell
          </h3>
          <p className="text-gray-600 leading-relaxed">
            Dedicated placement team ensuring maximum job opportunities for
            students
          </p>
        </div>

      </div>
    </section>

    

    </div>
    <Footer/>
    </>

  );
};

export default HomeContect;
