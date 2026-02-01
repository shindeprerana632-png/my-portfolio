function Contact() {
  return (
  <section id="contact" className="section">
  <div>
    <h2>Let’s Work Together</h2>
    <p>Have a project in mind? Fill out the form and I’ll get back to you.</p>
  </div>

  <form>
    <input type="text" placeholder="Your Name" />
    <input type="email" placeholder="Your Email" />
    <textarea placeholder="Message"></textarea>
    <button>Send Message</button>
  </form>
</section>

  );
}

export default Contact;
