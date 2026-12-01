
import {
  GraduationCap,
  Target,
  Eye,
  CalendarDays,
  DoorOpen,
  MessageSquare,
  Search,
  ShieldCheck,
  Users,
  Lightbulb
} from 'lucide-react'

function About() {
  const features = [
    {
      icon: CalendarDays,
      title: 'Campus Events',
      description:
        'Discover upcoming college events, activities and important campus programs.'
    },
    {
      icon: DoorOpen,
      title: 'Room Bookings',
      description:
        'Make campus room reservations through a simple and organized system.'
    },
    {
      icon: MessageSquare,
      title: 'Complaint Management',
      description:
        'Submit complaints and keep track of their progress and resolution.'
    },
    {
      icon: Search,
      title: 'Lost & Found',
      description:
        'Report lost belongings and help others find their missing items.'
    }
  ]

  const values = [
    {
      icon: Users,
      title: 'Student Focused',
      description:
        'Designed to make everyday campus activities easier for students.'
    },
    {
      icon: ShieldCheck,
      title: 'Organized System',
      description:
        'Keep campus information and services organized in one place.'
    },
    {
      icon: Lightbulb,
      title: 'Simple Experience',
      description:
        'A clean and easy-to-use platform for everyday campus needs.'
    }
  ]

  return (
    <div className="about-page">

      {/* Hero Section */}

      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-tag">
            ABOUT CAMPUSCONNECT
          </span>

          <h1>
            Connecting Students,
            <span> Simplifying Campus Life.</span>
          </h1>

          <p>
            CampusConnect is a smart campus management platform
            designed to bring essential college services together
            in one convenient place.
          </p>
        </div>

        <div className="about-hero-icon">
          <GraduationCap size={110} strokeWidth={1.2} />
        </div>
      </section>


      {/* Introduction */}

      <section className="about-intro">
        <div className="about-section-heading">
          <span>WHO WE ARE</span>
          <h2>Making Campus Life Better</h2>
        </div>

        <p>
          Managing everyday campus activities can sometimes be
          complicated. CampusConnect aims to make this experience
          simpler by providing a centralized platform where students
          can access useful campus services, stay updated and
          manage their activities efficiently.
        </p>
      </section>


      {/* Mission and Vision */}

      <section className="about-purpose">

        <div className="purpose-card">
          <div className="purpose-icon">
            <Target size={27} />
          </div>

          <h3>Our Mission</h3>

          <p>
            Our mission is to simplify campus management by making
            essential college services accessible, organized and
            convenient through one digital platform.
          </p>
        </div>

        <div className="purpose-card">
          <div className="purpose-icon">
            <Eye size={27} />
          </div>

          <h3>Our Vision</h3>

          <p>
            Our vision is to create a smarter and more connected
            campus environment where technology improves everyday
            student experiences.
          </p>
        </div>

      </section>


      {/* Features */}

      <section className="about-features">

        <div className="about-section-heading">
          <span>OUR SERVICES</span>
          <h2>Everything in One Place</h2>
          <p>
            Explore the essential services available through
            CampusConnect.
          </p>
        </div>

        <div className="about-feature-grid">

          {features.map((feature, index) => {
            const Icon = feature.icon

            return (
              <div className="about-feature-card" key={index}>
                <div className="about-feature-icon">
                  <Icon size={25} />
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>
              </div>
            )
          })}

        </div>
      </section>


      {/* Why Choose Us */}

      <section className="about-values">

        <div className="about-section-heading">
          <span>WHY CAMPUSCONNECT</span>
          <h2>Built Around Campus Needs</h2>
        </div>

        <div className="about-values-grid">

          {values.map((value, index) => {
            const Icon = value.icon

            return (
              <div className="about-value-item" key={index}>
                <Icon size={28} />

                <h3>{value.title}</h3>

                <p>{value.description}</p>
              </div>
            )
          })}

        </div>
      </section>


      {/* Closing Section */}

      <section className="about-closing">
        <GraduationCap size={38} />

        <h2>One Campus. One Platform.</h2>

        <p>
          CampusConnect brings campus services together
          to create a more organized and connected experience.
        </p>

        <span>CampusConnect — Smarter Campus Management.</span>
        <div className="about-creator">
         Made with ❤️ by <strong>Qutbuddin</strong>
        </div>
      </section>

    </div>
  )
}

export default About
