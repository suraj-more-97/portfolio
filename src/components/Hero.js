
import React, { useEffect, useState } from 'react';
import './Hero.css';
import profilePhoto from '../assets/suraj.jpeg';  // adjust path if needed

function Hero() {

  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  useEffect(() => {
    if (!isModalOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);

  return (
    <>
    <section className="hero">
      <button className="hero-photo-wrapper" type="button" onClick={openModal} aria-label="Open profile photo">
        <img src={profilePhoto} alt="Suraj More" className="hero-profile-photo" />
      </button>
      <h1>Hello, I'm <span className="highlight">SURAJ MORE</span></h1>
      <p>Skilled React developer specializing in dynamic, user-centric web interfaces with strong API integration skills.</p>
    
    </section>

    {/* Modal Popup */}
    {isModalOpen && (
      <div className="modal-overlay">
        <dialog open className="modal-content" aria-modal="true" aria-label="Profile photo">
          <button className="close-button" type="button" onClick={closeModal} aria-label="Close profile photo">&times;</button>
          <img src={profilePhoto} alt="Full Suraj More" className="modal-image" />
        </dialog>
      </div>
    )}
    </>

  );
}

export default Hero;

