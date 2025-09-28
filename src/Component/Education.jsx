import { Award, MapPin, Briefcase, Calendar } from "lucide-react";
import React, { useEffect, useState } from "react";

function Education() {
  const [visibleItems, setVisibleItems] = useState([]);
  const [, setTimelineVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.classList.contains("timeline-item")) {
              setTimelineVisible(true);
            } else {
              const index = parseInt(entry.target.dataset.index);
              setVisibleItems((prev) => [...new Set([...prev, index])]);
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    // Use setTimeout to ensure DOM is ready
    const timer = setTimeout(() => {
      const timelineElement = document.querySelector(".timeline-item");
      const educationItems = document.querySelectorAll(".education-item");

      if (timelineElement) observer.observe(timelineElement);
      educationItems.forEach((item) => observer.observe(item));
    }, 100);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  const education = [
    {
      institute: "Skill Shikshya",
      course: "Frontend with React",
      period: "JUN 2025 - SEP 2025",
      location: "Sankhamul, Kathmandu",
      description:
        "I completed my Frontend degree from Skill Shikshya, Sankhamul, Kathmandu. Throughout my studies, I was immersed in a variety of Languages that deepened my understanding of Web Development. From exploring JavaScript, React, TailwindCSS, TypeScript and Next.js to diving into Web Development. I gained practical insights into the world of Web development.",
      achievements: [
        "Improve my skills",
        "Create real world project.",
        "Improve in UI design for",
      ],
      skills: ["JavaScript", "React", "TailwindCSS", "TypeScript", "Next.js"],
    },
    {
      institute: "ACME College of Engineering",
      location: "Kathmandu",
      course: "Diploma in Computer Engineering",
      period: "SEP 2021 - JAN 2025",
      description:
        "I completed my Diploma degree in Computer Engineering (DCOM) from ACME College of Engineering, Kathmandu. Throughout my studies, I was immersed in a variety of subjects that deepened my understanding of computing and technology.",
      achievements: [
        "Completed comprehensive coursework in computer engineering",
        "Developed strong foundation in programming and system design",
        "Gained practical experience through hands-on projects",
      ],
      skills: [
        "C Programming",
        "Data Structures",
        "Computer Networks",
        "Database Management",
        "Electronics",
      ],
    },
  ];
  return (
    <section
      id="education"
      className="py-24 bg-background relative overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-green-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h3 className="text-4xl md:text-5xl font-semibold underline decoration-destructive underline-offset-8 text-foreground mb-6">
            Education
          </h3>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto delay-300">
            My education has been a journey of learning and development. Here
            are the details of my academic background.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Animation Timeline */}
            <div
              className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 w-1
                h-full bg-border rounded-full overflow-hidden"
            >
              <div
                className={`w-full bg-gradient-to-b from-destructive via-destructive/80
                    to-destructive/60 rounded-full transition-all duration-2000 ease-out`}
              >
                <div
                  className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b
                        from-destructive/60 to-transparent"
                ></div>
              </div>
            </div>
            {education.map((edu, index) => {
              return (
                <div
                  key={index}
                  className={`education-item relative flex items-center mb-20 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  } transition-all duration-1000 ${
                    visibleItems.includes(index)
                    ? "opacity-100 translate-y-0" :
                    "opacity-0 translate-y-10"}`}
                  data-index={index}
                  style={{
                    transitionDelay: `${index * 200}ms`,
                  }}
                >
                  {/* Animated Timeline Dots */}
                  <div
                    className={`absolute left-6 md:left-1/2 transform md:-translate-x-1/2 -translate-x-1/2
                    w-6 h-6 bg-destructive rounded-full border-4 border-background shadow-lg
                    z-10 transition-all duration-500 ${
                      visibleItems.includes(index) ? "scale-110" : "scale-0"
                    }`}
                    style={{ transitionDelay: `${index * 400}ms` }}
                  >
                    <div className="absolute inset-0 bg-destructive rounded-full"></div>
                    <div className="absolute inset-0 bg-destructive/80 rounded-full animate-pulse"></div>
                  </div>
                  {/* Content Card */}
                  <div
                    className={`ml-16 md:ml-0 md:w-1/2 ${
                      index % 2 === 0 ? "md:pr-8" : "md:pl-8"
                    }`}
                  >
                    <div
                      className={`bg-card p-8 rounded-2xl shadow-2xl border
                        border-border hover:border-destructive transition-all duration-500
                        transform hover:scale-105 hover:shadow-destructive/20 group`}
                    >
                      <div
                        className="flex item-center gap-3 mb-6 group-hover:transform
                        group-hover:scale-105 transition-all duration-300"
                      >
                        <div
                          className="w-12 h-12 bg-destructive rounded-lg flex
                        items-center justify-center group-hover:bg-destructive/80 transition-all duration-300
                        group-hover:rotate-6"
                        >
                          <Briefcase className="w-6 h-6 text-primary-foreground" />
                        </div>
                        <div>
                          <h3
                            className="text-xl font-bold text-card-foreground
                            group-hover:text-destructive transition-colors duration-300"
                          >
                            {edu.institute}
                          </h3>
                          <div className="flex items-center gap-2 text-destructive text-sm">
                            <Calendar className="w-4 h-4" />
                            {edu.period}
                          </div>
                        </div>
                      </div>
                      {/* course */}
                      <div className="mb-4">
                        <h4
                          className="text-lg font-semibold text-destructive mb-2
                        group-hover:text-destructive/80 transition-colors duration-300"
                        >
                          {edu.course}
                        </h4>
                        <div className="flex items-center gap-2 text-destructive text-sm">
                          <MapPin className="w-4 h-4" />
                          {edu.location}
                        </div>
                      </div>
                      {/* Description */}
                      <div
                        className="text-muted-foreground mb-6 leading-relaxed
                        group-hover:text-card-foreground transition-all duration-300"
                      >
                        {edu.description}
                      </div>
                      {/* Achievements */}
                      {edu.achievements && edu.achievements.length > 0 && (
                        <div className="mb-6">
                          <h5
                            className="font-semibold text-card-foreground flex items-center gap-2
                          group-hover:text-destructive transition-all duration-300"
                          >
                            <Award className="w-4 h-4 text-destructive" />
                            Key Achievements
                          </h5>
                          <ul className="space-y-2">
                            {edu.achievements.map((achv, achindex) => {
                              return (
                                <li
                                  key={achindex}
                                  className={`text-muted-foreground text-sm flex
                             items-start gap-3 group-hover:text-card-foreground transition-all duration-300`}
                                  style={{
                                    animationDelay: `${
                                      index * 300 * achindex * 200 * 1500
                                    }ms`,
                                  }}
                                >
                                  <span
                                    className="w-2 h-2 bg-destructive rounded-full mt-2
                             flex-shrink-0"
                                  ></span>
                                  {achv}
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      )}

                      {/* Skills */}
                      {edu.skills && edu.skills.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {edu.skills.map((skill, skillIndex) => {
                            return (
                              <span
                                key={skillIndex}
                                className="bg-destructive text-primary-foreground text-xs font-semibold px-3
                                  py-1 rounded-full transition-all duration-300 hover:bg-destructive/80"
                                style={{
                                  animationDelay: `${
                                    index * 300 * skillIndex * 100 * 18000
                                  }ms`,
                                }}
                              >
                                {skill}
                              </span>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
export default Education;
