import { Reveal } from "@/components/reveal"

export function Team() {
  const teamMembers = [
    {
      name: "Bella Liu",
      title: "Founder & Executive Director",
      image: "/images/bella-liu-new.png",
      objectPosition: "center 32%",
      scale: 1.7,
    },
    {
      name: "Christine Wang",
      title: "Deputy Director",
      image: "/images/christine-wang-new.png",
      objectPosition: "center 22%",
      scale: 1.7,
    },
    {
      name: "Chelsea Zhong",
      title: "Creative Director",
      image: "/images/chelsea-zhong-new.jpg",
      objectPosition: "center",
      scale: 1.25,
    },
    {
      name: "Cyrus Ho",
      title: "Director of Fundraising",
      image: "/images/cyrus-ho-new.png",
      objectPosition: "center 34%",
      scale: 1.5,
    },
    {
      name: "Hazel Chan",
      title: "Director of Finance",
      image: "/images/hazel-chan-new.png",
      objectPosition: "center 22%",
      scale: 2.3,
    },
    {
      name: "Avani Khare",
      title: "Director of Community Relations",
      image: "/images/avani-khare-new.png",
      objectPosition: "34% 40%",
      scale: 1.3,
    },
    {
      name: "Chloe Sun",
      title: "Director of Volunteering",
      image: "/images/chloe-sun-new.jpg",
      objectPosition: "center",
      scale: 1,
    },
    {
      name: "Catherine Dang",
      title: "Junior Director of Volunteering",
      image: "/images/cathie-dang-new.png",
      objectPosition: "54% 40%",
      scale: 1.2,
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          {/* Accent Line */}
          <div className="flex justify-center mb-4">
            <div className="h-1 w-12 bg-primary rounded-full"></div>
          </div>

          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-3 text-balance">
            Meet Our Team
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The people behind the mission
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <Reveal key={member.name} delay={(index % 3) * 90}>
              <div
                className="group flex flex-col items-center text-center transition-transform duration-300 hover:scale-105"
              >
                {/* Profile Photo */}
                <div className="relative mb-6 w-48 h-48 rounded-full overflow-hidden border-4 border-card shadow-lg group-hover:shadow-2xl transition-shadow duration-300">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    style={{ objectPosition: member.objectPosition, transform: `scale(${member.scale})` }}
                    className="w-full h-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
                  />
                  {/* Subtle glow effect on hover */}
                  <div className="absolute inset-0 rounded-full bg-primary opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                </div>

                {/* Member Info */}
                <h3 className="text-2xl font-serif font-bold text-foreground mb-2">
                  {member.name}
                </h3>
                <p className="text-md text-muted-foreground">
                  {member.title}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
