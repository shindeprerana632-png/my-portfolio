import profile from "../assets/images/profile.jpg"

function Hero() {
  return (
    <section className="hero hero-grid">
      <div className="hero-text">
        <h1>I Build Websites That Help Businesses Grow</h1>
        <p>
          I design and develop fast, modern, and mobile-friendly websites
          that convert visitors into customers.
        </p>
        <a href="#contact" className="btn">Get Your Website</a>
      </div>

      <div className="hero-image">
        <img src={profile} alt="Profile" />
      </div>
    </section>
  )
}

export default Hero
