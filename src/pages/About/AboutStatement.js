import React from 'react'

export default function AboutStatement() {
  return (
    <>
    <section className="aboutpage-state bodygap">
        <div className="row align-items-center">
            <div className="col-lg-5 col-sm-7 col-md-4">
                <img src="/image/about-state-1.webp" className="img-responsive aboutstate-img1" alt="about" loading="lazy"/>
            </div>

            <div className="col-lg-3 col-sm-5 col-md-3">
                <img src="/image/about-state-2.webp" className="img-responsive aboutstate-img2" alt="about" loading="lazy"/>
            </div>

            <div className="col-lg-4 col-sm-12 col-md-5">
                <div className="aboutstate-text wow animate__animated animate__slideInRight" data-wow-duration="1.2s" data-wow-delay="0.1s">
                    <h3 className="heading">The Statement</h3>
                    <p>Founded with a vision to celebrate mindful craftsmanship, the label embodies a harmonious blend of heritage and innovation. Each collection embraces authenticity and traceability, weaving natural fabrics, refined detailing, and conscious processes into timeless design. Every piece transcends seasons a narrative of the maker, the material, and the meaningful journey behind its creation.</p>
                </div>
            </div>

        </div>
    </section>
    </>
  )
}
