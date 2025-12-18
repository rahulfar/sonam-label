import React from 'react'
import { Link } from "react-router-dom";

export default function ProcessContent() {
  return (
    <>
    <section className="processpage">
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-lg-10 col-md-10">
                    <div className="process-head">
                        <h1 className="heading">The Sonam Label Bespoke Journey</h1>

                        <p>At Sonam Label, every bridal ensemble begins with you. We believe your Mehendi or Haldi outfit should reflect your personality, your rituals, and your story. From choosing the fabrics and palette to defining the embroidery, silhouettes, and embellishment details, our process is built around your vision. You share your preferences - we shape them into a beautifully crafted, couture-level creation made exclusively for you.</p>
                            
                        <p>Sonam Label shapes your vision into refined reality with thoughtful design, hand-embellished artistry, transparent collaboration, and flawless tailored finishes-blending tradition and modern elegance for a confidently personal celebration.</p>
                    </div>
                </div>

                <div className="col-lg-8 col-md-8">
                    <div className="process-stepbox wow animate__animated animate__slideInUp" data-wow-duration="1.2s" data-wow-delay="0.1s">
                        <img src="/image/process-step-1.webp" alt="step" loading="lazy"/>
                        <h2 className='prostep-head'>Give us a peek into your style</h2>
                        <p>Tell us about yourself, your event, and the mood you want to create. Show us your ideas references, colours, moods, or anything that inspires your dream outfit. Fabric choices, preferred colours, silhouettes, embellishments, and your budget-everything that matters. Reach us through WhatsApp, call, or email-whatever feels easiest for you.</p>
                    </div>

                    <div className="process-stepbox wow animate__animated animate__slideInUp" data-wow-duration="1.2s" data-wow-delay="0.1s">
                        <img src="/image/process-step-2.webp" alt="step" loading="lazy"/>
                        <h3 className='prostep-head'>Approve Your Custom Design Sketch</h3>
                        <p>We translate your ideas into a personalised sketch crafted by our design team. You’ll receive the sketch for review, edits, and approval. (A nominal sketch fee is adjusted in your final order.) Once approved, your dedicated project dashboard lets you track every detail of your outfit’s journey.</p>
                    </div>

                    <div className="process-stepbox wow animate__animated animate__slideInUp" data-wow-duration="1.2s" data-wow-delay="0.1s">
                        <img src="/image/process-step-3.webp" alt="step" loading="lazy"/>
                        <h4 className='prostep-head'>Give us finer details</h4>
                        <p>Measurements & Exact Color (we will provide you fabric swatches to choose from). On confirmation production will start.</p>
                        <p>Work in progress pictures will be sent to you and uploaded on dashboard. On completion of production we send you the images of your outfit.</p>
                    </div>

                    <div className="process-stepbox wow animate__animated animate__slideInUp" data-wow-duration="1.2s" data-wow-delay="0.1s">
                        <img src="/image/process-step-4.webp" alt="step" loading="lazy"/>
                        <h4 className='prostep-head'>Be ready to be dazzled as your outfit arrives at your doorstep</h4>
                        <p>Payment (Balance + Shipping If applicable)</p>
                        <p>We hand package your outfit and dispatch it with love.</p>
                    </div>

                    <div className='process-stepbtun'>
                        <Link className="default-btn red-default">start now</Link>
                    </div>
                </div>

            </div>
        </div>

        <img src="/image/process-line.webp" className="process-shape" alt="line" loading="lazy"/>
    </section>
    </>
  )
}
