import Footer from "../(public)/(root components)/components/Footer";
import CoursesSection from "./components/CoursesSection";
import ProjectsSection from "./components/ProjectsSection";
import Image from "next/image";
import Link from "next/link";

interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
}

const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Sagar Malla",
    role: "Website Designer & Developer",
    image: "",
  },
  { id: 2, name: "Rebbca Thapa", role: "Graphic Designer", image: "" },
  { id: 3, name: "Manjit Sah", role: "CTO", image: "" },
  { id: 4, name: "Anuska Shrestha", role: "Counsellor", image: "" },
];

const loopingTeamMembers = [...teamMembers, ...teamMembers];

const InnovatorsPage = () => {
  return (
    <div id="home" className="min-h-screen bg-white text-black">
      <section className="bg-linear-to-r from-blue-400 via-blue-200 to-indigo-200 text-gray-900 py-20 px-6">
        <div className="max-w-6xl mx-auto mt-6 grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 lg:gap-10 items-center">
          <div className="text-center lg:text-right">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Build Real Skills for a Tech Career
            </h1>
            <p className="text-base md:text-lg">
              Learn by doing with industry-focused courses, guided mentorship,
              and practical projects that prepare you for modern IT roles.
            </p>
          </div>

          <div className="flex justify-center">
            <Image
              src="/veduinnovators.png"
              alt="Vedu Innovators Logo"
              width={280}
              height={180}
              className="w-45 sm:w-55 md:w-65 h-auto object-contain"
              priority
            />
          </div>

          <div className="text-center lg:text-left">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Innovate, Create, and Grow
            </h2>
            <p className="text-base md:text-lg">
              Join a supportive learning community where you can turn ideas into
              real-world solutions and confidently launch your professional
              journey.
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact-us"
            className="w-full sm:w-auto text-center rounded-xl bg-blue-700 px-6 py-3 text-white font-semibold shadow-md transition-colors hover:bg-blue-800"
          >
            Book a Demo
          </Link>
          <Link
            href="/contact-us"
            className="w-full sm:w-auto text-center rounded-xl bg-orange-500 px-6 py-3 text-white font-semibold shadow-md transition-colors hover:bg-orange-600"
          >
            Partner with Vedu Innovators
          </Link>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center">
            Discover a New Way of Learning with Vedu
          </h2>
          <p className="text-lg text-gray-700 mb-8 text-center">
            New way takes a specialized approach to educating students with
            learning differences. Teachers use multi-sensory teaching
            techniques, evidence-based curriculums and specialized interventions
            to help students progress academically.
          </p>
        </div>
      </section>

      <CoursesSection />

      <section id="about" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center">About Us</h2>
          <p className="text-lg text-gray-700 text-center">
            Say goodbye to the traditional way of studying and hello to a whole
            new world of learning at Vedu Global Institute. VEDU GLOBAL
            INSTITUTE has a range of Courses in IT that offer something to
            everyone. We believe in practical learning, real-world projects, and
            mentorship from industry professionals.
          </p>
        </div>
      </section>

      <ProjectsSection />

      <section id="team" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center">Our Team</h2>
          <p className="text-lg text-gray-700 text-center mb-12">
            Our dedicated team at Vedu Global Technology is passionate about
            providing top-notch IT education and services.
          </p>
          <div className="team-marquee relative">
            <div className="pointer-events-none absolute left-0 top-0 h-full w-16 bg-linear-to-r from-white to-transparent z-10" />
            <div className="pointer-events-none absolute right-0 top-0 h-full w-16 bg-linear-to-l from-white to-transparent z-10" />

            <div className="overflow-hidden">
              <div className="animate-scroll gap-6 py-2">
                {loopingTeamMembers.map((member, index) => (
                  <div
                    key={`${member.id}-${index}`}
                    className="w-64 sm:w-72 shrink-0 rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                  >
                    <div className="bg-gray-300 w-28 h-28 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="text-gray-600 text-sm">No Image</span>
                    </div>
                    <h3 className="text-xl font-bold text-black">
                      {member.name}
                    </h3>
                    <p className="text-gray-600 mt-2">{member.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p className="text-center text-sm text-gray-500 mt-6">
            Hover to pause the carousel.
          </p>
        </div>
      </section>

      <section id="contact">
        <Footer />
      </section>
    </div>
  );
};

export default InnovatorsPage;
