import React from 'react'

export default function AboutEmotion() {
  return (
    <>
    <section className="aboutpage-emotion">
        <div className="container">
            <div className="row align-items-center">

                <div className="col-lg-5 col-md-5 order-2 order-md-1 order-lg-1">
                    <img src="/image/sonam.webp" className="img-responsive" alt="about" loading="lazy"/>
                </div>

                <div className="col-lg-7 col-md-7 order-1 order-md-2 order-lg-2">
                    <div className="aboutemotion-text wow animate__animated animate__fadeInUp" data-wow-duration="1s" data-wow-delay="0.1s">
                        <h4 className="heading">Bespoke Emotions</h4>
                        <p className='gradient-color'>“Craft is The Soul Made Tangible.”</p>
                        
                        <p>With an innate love for handmade artistry, Sonam began her journey with a vision to preserve India’s craft heritage through a mindful, contemporary lens. What started as a fascination for textiles and traditional techniques soon evolved into a purpose-driven label rooted in authenticity and modern sensibility.</p>

                        <p>Available through select appointments, Sonam believes that true luxury lies in consciousness in garments created with patience, purity, and purpose. Each creation becomes a work of art that celebrates craftsmanship, individuality, and the enduring beauty of handmade design.</p>
                    </div>
                </div>

            </div>
        </div>
    </section>
    </>
  )
}
