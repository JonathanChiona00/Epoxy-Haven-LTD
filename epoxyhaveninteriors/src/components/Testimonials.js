import React, { useState, useEffect } from 'react';
import '../styles/Testimonials.css';

const testimonialsData = [
  {
    id: 1,
    text: "The metallic epoxy finish in our lobby is absolutely breathtaking. Epoxy Haven transformed our entire space!",
    author: "Kudzai"
  },
  {
    id: 2,
    text: "Professional, efficient, and the results speak for themselves. The flake flooring in my garage looks incredible.",
    author: "Chengetai"
  },
  {
    id: 3,
    text: "I requested a custom 3D design for my studio, and they exceeded all expectations. True artists!",
    author: "David"
  },
  {
    id: 4,
    text: "Their attention to detail and customer service is unmatched. The matte black finish is sleek and modern.",
    author: "Rumbidzai Kasore"
  },
  {
    id: 5,
    text: "The team was swift and the quartz broadcast flooring we got for our patio is both durable and stunning.",
    author: "Vengai Moyo"
  },
  {
    id: 6,
    text: "From the first inquiry to the final polish, the service was impeccable. Our commercial space has never looked better.",
    author: "David Maanda"
  },
  {
    id: 7,
    text: "I was hesitant about epoxy flooring for my kitchen, but they guided me perfectly. The result is just breathtaking.",
    author: "Farai Mureza"
  },
  {
    id: 8,
    text: "Highly recommend their services! The team was on time, well-equipped, and delivered a flawless finish.",
    author: "Elliot Mawere"
  },
  {
    id: 9,
    text: "The neon glow elements added to our entertainment room’s floor were exactly what we were looking for. A masterpiece!",
    author: "Henry Mutara"
  },
  {
    id: 10,
    text: "Pristine, premium, and built to last. Epoxy Haven Interiors truly delivers on their promise of perfection.",
    author: "Munyaradzi Kasandu"
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonialsData.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="section-title">
        <h2 className="neon-text">Client <span className="text-white">Testimonials</span></h2>
        <p style={{ textAlign: "center", color: "var(--text-gray)", marginTop: "10px" }}>
          What our clients are saying about our flawless seamless finishes
        </p>
      </div>

      <div className="testimonial-container">
        {testimonialsData.map((testimonial, index) => (
          <div
            key={testimonial.id}
            className={`testimonial-card glass ${index === currentIndex ? 'active' : ''}`}
          >
            <p className="testimonial-text">"{testimonial.text}"</p>
            <h4 className="testimonial-author">- {testimonial.author}</h4>
          </div>
        ))}
      </div>

      <div className="testimonial-dots">
        {testimonialsData.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
          ></span>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
