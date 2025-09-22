import React, { useState } from 'react';
import profileImg from './assets/profile.jpg';
import { useForm, ValidationError } from '@formspree/react';

const App = () => {
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState(null); // 'contact' or 'feedback'

  const [contactState, handleContactSubmit] = useForm("xdkzjazj"); // Contact form ID
  const [feedbackState, handleFeedbackSubmit] = useForm("mzzaylap"); // Feedback form ID

  const openContactModal = () => {
    setModalType('contact');
    setShowModal(true);
  };

  const openFeedbackModal = () => {
    setModalType('feedback');
    setShowModal(true);
  };

  const closeModal = () => setShowModal(false);

  return (
    <div>
      {/* 🔹 NAVBAR */}
      <nav className='nav'>
        <h1 className='title'>Martins Godwin</h1>
        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#project">Project</a>
          <a href="#feedback">Feedback</a>
          <a href="#about">About</a>
        </div>
        <div className='btn'>
          <button className='contact-btn' onClick={openContactModal}>Contact Me</button>
          <button className='feedback-btn' onClick={openFeedbackModal}>Feedback</button>
        </div>
      </nav>

      {/* 🔹 MODAL */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="close-modal" onClick={closeModal}>&times;</button>
            <h2>{modalType === 'contact' ? 'Contact Me' : 'Feedback'}</h2>

            {modalType === 'contact' ? (
              contactState.succeeded ? (
                <p>🎉 Thanks for reaching out! I’ll get back to you soon.</p>
              ) : (
                <form className="modal-form" onSubmit={handleContactSubmit}>
                  <input type="text" name="name" placeholder="Your Name" required className="input" />
                  <input type="email" name="email" placeholder="Your Email" required className="input" />
                  <textarea name="message" placeholder="Your Message" required className="input" style={{ minHeight: 80 }} />
                  <ValidationError prefix="Email" field="email" errors={contactState.errors} />
                  <ValidationError prefix="Message" field="message" errors={contactState.errors} />
                  <button type="submit" className="btn" disabled={contactState.submitting}>
                    {contactState.submitting ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )
            ) : (
              feedbackState.succeeded ? (
                <p>🎉 Thanks for your feedback!</p>
              ) : (
                <form className="modal-form" onSubmit={handleFeedbackSubmit}>
                  <input type="email" name="email" placeholder="Your Email" required className="input" />
                  <textarea name="message" placeholder="Your Feedback" required className="input" style={{ minHeight: 80 }} />
                  <ValidationError prefix="Email" field="email" errors={feedbackState.errors} />
                  <ValidationError prefix="Message" field="message" errors={feedbackState.errors} />
                  <button type="submit" className="btn" disabled={feedbackState.submitting}>
                    {feedbackState.submitting ? "Submitting..." : "Submit Feedback"}
                  </button>
                </form>
              )
            )}
          </div>
        </div>
      )}

      {/* 🔹 HERO SECTION */}
      <div className="hero">
        <h1>Building Ideas, Turning Great Vision Into Reality.</h1>
        <p>I craft modern web experiences and deliver solutions tailored to your needs.</p>
      </div>

      {/* 🔹 PROJECTS */}
      <div className="projects" id='project'>
        <h1>My Projects</h1>
        <div className="plans"> 
          {/* Project Cards */}
          <div className='cards'>
            <h2>Alpha Emulator</h2>
            <p>Your portal to nostalgia and new adventures in gaming.</p>
            <a href='https://alphaemulator.vercel.app' target="_blank"><button className='btn'>View Site</button></a>
          </div>
          <div className='cards'>
            <h2>AlphaFlix</h2>
            <p>AlphaFlix brings cinema to your screen—anywhere, anytime.</p>
            <a href='https://alphaflix.netlify.app' target="_blank"><button className='btn'>View Site</button></a>
          </div>
          <div className='cards'>
            <h2>AlphaEstate</h2>
            <p>With AlphaEstate by your side you can own a mansion.</p>
            <a href='https://1streactever.netlify.app/' target="_blank"><button className='btn'>View Site</button></a>
          </div>
          <div className='cards'>
            <h2>Mini AI</h2>
            <p>Mini AI: Your assistant for PDF and image analysis.</p>
            <a href='https://alphapdfai.netlify.app/' target="_blank"><button className='btn'>View Site</button></a>
          </div>
        </div>
      </div>

      {/* 🔹 FEEDBACK SECTION */}
      <div className="feedback-form" id='feedback'>
        {feedbackState.succeeded ? (
          <p>🎉 Thanks for your feedback!</p>
        ) : (
          <form onSubmit={handleFeedbackSubmit}>
            <h1>Type your feedback</h1>
            <input className='input' type="email" name="email" placeholder='Enter your email' required />
            <textarea name="message" placeholder="Enter your message" required></textarea>
            <ValidationError prefix="Email" field="email" errors={feedbackState.errors} />
            <ValidationError prefix="Message" field="message" errors={feedbackState.errors} />
            <button type="submit" disabled={feedbackState.submitting}>
              {feedbackState.submitting ? "Submitting..." : "Submit Feedback"}
            </button>
          </form>
        )}
      </div>

      {/* 🔹 ABOUT SECTION */}
      <div className="about" id='about'>
        <h1>About Me</h1>
        <img src="/profile.jpg" alt="profile" />
        <div className='about-content'>
          <p>I'm a passionate software developer with a strong interest in web development. I enjoy creating beautiful and functional websites that provide a great user experience. I strive to stay updated with the latest technologies and best practices in the industry.</p>
          <h3>Skills</h3>
          <ul>
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
            <li>React JS</li>
          </ul>
          <ul>
            <li>Name: Godwin Temitope Martins</li>
            <li>Email: wayawayajunior01@gmail.com</li>
            <li>Tel: +2349071602631</li>
          </ul>
          <h3>Get to know me better on social media platforms</h3>
          <div className="social-media"> 
            <a href="https://www.facebook.com/profile.php?id=100085848934385" target="_blank"><img src="https://img.icons8.com/fluency/48/000000/facebook-new.png" alt="facebook" /></a>
            <a href="https://www.instagram.com/marti_nezjunior55/" target="_blank"><img src="https://img.icons8.com/fluency/48/000000/instagram-new.png" alt="instagram" /></a>
            <a href="https://wa.me/2349071602631" target="_blank"><img src="https://img.icons8.com/fluency/48/000000/whatsapp.png" alt="whatsapp" /></a>
            <a href="https://t.me/martinsgodwin" target="_blank"><img src="https://img.icons8.com/fluency/48/000000/telegram-app.png" alt="telegram" /></a>
          </div>
        </div>
      </div>

      {/* 🔹 FOOTER */}
      <footer className="footer">
        <div className="footer-content">
          <p>&copy; {new Date().getFullYear()} Godwin Temitope Martins. All rights reserved.</p>
          <div className="footer-social">
            <a href="https://www.facebook.com/profile.php?id=100085848934385" target="_blank" rel="noopener noreferrer">
              <img src="https://img.icons8.com/fluency/32/000000/facebook-new.png" alt="facebook" />
            </a>
            <a href="https://www.instagram.com/marti_nezjunior55/" target="_blank" rel="noopener noreferrer">
              <img src="https://img.icons8.com/fluency/32/000000/instagram-new.png" alt="instagram" />
            </a>
            <a href="https://wa.me/2349071602631" target="_blank" rel="noopener noreferrer">
              <img src="https://img.icons8.com/fluency/32/000000/whatsapp.png" alt="whatsapp" />
            </a>
            <a href="https://t.me/martinsgodwin" target="_blank" rel="noopener noreferrer">
              <img src="https://img.icons8.com/fluency/32/000000/telegram-app.png" alt="telegram" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
