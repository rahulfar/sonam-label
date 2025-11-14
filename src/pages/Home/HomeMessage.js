import React from 'react'

export default function HomeMessage() {
  return (
    <>
    <section className="home-message bodygap">
        <img src="/image/message-banner.webp" className="img-responsive message-desktop" alt="message" loading="lazy"/>
        <img src="/image/message-banner-mobile.webp" className="img-responsive message-mobile" alt="message" loading="lazy"/>

        <div className="homemessage-text wow animate__animated animate__slideInRight" data-wow-duration="1.1s" data-wow-delay="0.2s">
            <div>
                <p>Sonam Label is a bridal couture house that transforms love, legacy, and artistry into timeless treasures luxurious yet versatile ensembles that embody tradition, modernity, and the royal elegance of every bride.</p>
                <span>- Sonam Brahme</span>
            </div>
        </div>
    </section> 
    </>
  )
}
