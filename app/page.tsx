// "use client";
// import Image from "next/image";
// import { motion } from "framer-motion";

// export default function Home() {
//   return (
//     <div className="min-h-screen flex flex-col bg-gradient-to-b from-sky-50 to-white text-gray-900">
//       {/* 🌐 Navbar */}
//       <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-md border-b border-sky-100">
//         <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
//           <h1 className="text-2xl font-bold text-sky-600">
//             MedEase<span className="text-gray-800">HMS</span>
//           </h1>
//           <ul className="hidden md:flex gap-8 text-sm font-medium">
//             <li><a href="#features" className="hover:text-sky-600">Features</a></li>
//             <li><a href="#about" className="hover:text-sky-600">About</a></li>
//             <li><a href="#contact" className="hover:text-sky-600">Contact</a></li>
//           </ul>
//           <div className="flex gap-3">
//             <a href="/login" className="text-sm font-semibold hover:text-sky-600">Login</a>
//             <a
//               href="/register"
//               className="bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold px-4 py-2 rounded-full transition"
//             >
//               Get Started
//             </a>
//           </div>
//         </div>
//       </nav>

//       {/* 🌟 Hero Section */}
//       <main className="flex-1 flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto px-6 py-20 gap-10">
//         {/* Left side content */}
//         <motion.div
//           initial={{ opacity: 0, x: -40 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.8 }}
//           className="flex-1"
//         >
//           <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
//             Modern <span className="text-sky-600">Hospital Management</span> for the Future
//           </h2>
//           <p className="text-lg text-gray-600 mb-8">
//             Streamline patient records, appointments, and medical operations all in one secure, 
//             intelligent platform designed for doctors, admins, and patients.
//           </p>
//           <div className="flex flex-wrap gap-4">
//             <a
//               href="/login"
//               className="bg-sky-600 hover:bg-sky-700 text-white font-semibold px-6 py-3 rounded-full transition"
//             >
//               Get Started
//             </a>
//             <a
//               href="#features"
//               className="border border-sky-600 text-sky-600 font-semibold px-6 py-3 rounded-full hover:bg-sky-50 transition"
//             >
//               Learn More
//             </a>
//           </div>
//         </motion.div>

//         {/* Right side image */}
//         <motion.div
//           initial={{ opacity: 0, x: 40 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.8 }}
//           className="flex-1 flex justify-center"
//         >
//           <Image
//             src="/hospital.jpg" // you can replace this with your own image
//             alt="Hospital dashboard"
//             width={500}
//             height={400}
//             className="drop-shadow-xl"
//           />
//         </motion.div>
//       </main>

//       {/* 💙 Footer */}
//       <footer className="bg-sky-600 text-white text-center py-6">
//         <p className="text-sm">
//           © {new Date().getFullYear()} MedEase HMS — All rights reserved.
//         </p>
//       </footer>
//     </div>
//   );
// }


"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-sky-50 to-white text-gray-900">
      {/* 🌐 Navbar */}
      <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-md border-b border-sky-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-sky-600">
            Latahzan<span className="text-gray-800">Clinic</span>
          </h1>
          <ul className="hidden md:flex gap-8 text-sm font-medium">
            <li><a href="#features" className="hover:text-sky-600">Features</a></li>
            <li><a href="#about" className="hover:text-sky-600">About</a></li>
            <li><a href="#contact" className="hover:text-sky-600">Contact</a></li>
          </ul>
          <div className="flex gap-3">
            <a href="/login" className="text-sm font-semibold hover:text-sky-600">Login</a>
            <a
              href="/register"
              className="bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold px-4 py-2 rounded-full transition"
            >
              Get Started
            </a>
          </div>
        </div>
      </nav>

      {/* 🌟 Hero Section */}
      <main className="flex-1 flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto px-6 py-20 gap-10">
        {/* Left side content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Welcome to <span className="text-sky-600">Latahzan Clinic & Maternity Hospital</span>
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Compassionate care for mothers, children, and families — where healing meets hope.
            We provide quality healthcare with modern facilities and experienced professionals.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="/login"
              className="bg-sky-600 hover:bg-sky-700 text-white font-semibold px-6 py-3 rounded-full transition"
            >
              Book an Appointment
            </a>
            <a
              href="#features"
              className="border border-sky-600 text-sky-600 font-semibold px-6 py-3 rounded-full hover:bg-sky-50 transition"
            >
              Learn More
            </a>
          </div>
        </motion.div>

        {/* Right side image */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 flex justify-center"
        >
          <Image
            src="/hospital.jpg"
            alt="Latahzan Clinic and Maternity Hospital"
            width={500}
            height={400}
            className="rounded-xl shadow-lg object-cover"
          />
        </motion.div>
      </main>

      {/* 💡 Features Section */}
      <section id="features" className="py-20 bg-white text-center">
        <h2 className="text-3xl font-bold text-sky-700 mb-12">Our Key Features</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-8 md:px-20">
          {[
            {
              title: "24/7 Emergency Care",
              desc: "Always available for urgent medical assistance with fully equipped facilities.",
              icon: "🚑",
            },
            {
              title: "Experienced Specialists",
              desc: "Our team of certified doctors and nurses ensures top-quality care.",
              icon: "👨‍⚕️",
            },
            {
              title: "Advanced Maternity Ward",
              desc: "Comfortable and secure maternity services for expectant mothers.",
              icon: "🤰",
            },
            {
              title: "Modern Laboratory",
              desc: "Accurate diagnostics and tests with cutting-edge medical equipment.",
              icon: "🔬",
            },
            {
              title: "Online Appointments",
              desc: "Easily schedule and manage your medical appointments online.",
              icon: "💻",
            },
            {
              title: "Pharmacy & Consultation",
              desc: "On-site pharmacy and consultations for complete patient convenience.",
              icon: "💊",
            },
          ].map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-sky-50 p-8 rounded-2xl shadow-sm hover:shadow-md transition"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-sky-700 mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 🏥 About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-10">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <Image
              src="/hospital.jpg"
              alt="About Latahzan Clinic"
              width={500}
              height={400}
              className="rounded-2xl shadow-md object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <h2 className="text-3xl font-bold text-sky-700 mb-4">About Us</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Founded on compassion and excellence, Latahzan Clinic and Maternity Hospital provides
              world-class medical care to our patients. Our mission is to deliver affordable,
              accessible, and exceptional healthcare for families and individuals.
            </p>
            <p className="text-gray-700 leading-relaxed">
              We combine cutting-edge technology with a patient-first philosophy, ensuring every
              visitor receives personalized care in a warm and welcoming environment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 📞 Contact Section */}
      <section id="contact" className="py-20 bg-white text-center">
        <h2 className="text-3xl font-bold text-sky-700 mb-8">Contact Us</h2>
        <p className="text-gray-600 mb-6">
          Have a question or need assistance? We’re here to help.
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-8 max-w-4xl mx-auto px-6">
          <div className="bg-sky-50 p-6 rounded-xl shadow-sm flex-1">
            <h3 className="text-lg font-semibold text-sky-700 mb-2">📍 Address</h3>
            <p className="text-gray-700">123 Health Avenue, Kano, Nigeria</p>
          </div>
          <div className="bg-sky-50 p-6 rounded-xl shadow-sm flex-1">
            <h3 className="text-lg font-semibold text-sky-700 mb-2">📞 Phone</h3>
            <p className="text-gray-700">+234 801 234 5678</p>
          </div>
          <div className="bg-sky-50 p-6 rounded-xl shadow-sm flex-1">
            <h3 className="text-lg font-semibold text-sky-700 mb-2">📧 Email</h3>
            <p className="text-gray-700">info@latahzanclinic.com</p>
          </div>
        </div>
      </section>

      {/* 💙 Footer */}
      <footer className="bg-sky-600 text-white text-center py-6">
        <p className="text-sm">
          © {new Date().getFullYear()} Latahzan Clinic & Maternity Hospital — All rights reserved.
        </p>
      </footer>
    </div>
  );
}
