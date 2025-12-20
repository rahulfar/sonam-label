import React from 'react'
import { Link } from "react-router-dom";

export default function CollaborationContent() {
  return (
    <>
    <section className="collabpage-name">
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-lg-10 col-md-10">
                    <div className="collabname-text">
                        <h1 className="heading">Sana Raees Khan x Sonam’s Label</h1>

                        <p>Sonam’s Label proudly collaborated with renowned public figure Sana Raees Khan during her journey in Bigg Boss 17, creating a standout fashion moment inside one of India’s most-watched reality spaces.</p>

                        <p>Sana was featured wearing Sonam’s signature handcrafted ensemble, reflecting the brand’s commitment to refined craftsmanship, luxurious detailing, and timeless elegance. The collaboration highlighted how Sonam’s couture harmonises effortlessly with strong, dynamic personalities-bringing artistry, confidence, and individuality to the forefront. This moment not only showcased Sonam’s design vision on a national platform but also celebrated the power of couture in shaping unforgettable on-screen presence.</p>
                   
                        <Link to={"/contact"} className="default-btn red-default">Explore</Link>

                        <div className='collabname-image'>
                            <img src="/image/collab-1.webp" className="img-responsive wow animate__animated animate__fadeInLeft" data-wow-duration="1.2s" data-wow-delay="0.4s" alt="collaboration" loading="lazy"/>
                            <img src="/image/collab-2.webp" className="img-responsive wow animate__animated animate__fadeInRight" data-wow-duration="1.2s" data-wow-delay="0.4s" alt="collaboration" loading="lazy"/>
                        </div>

                        <h2 className="heading">Adhyata Designs x Sonam’s Label</h2>
                        <p className="wow animate__animated animate__fadeInUp" data-wow-duration="1.2s" data-wow-delay="0.3s">A collaboration that celebrates artistry, grace, and modern sophistication. Adhyata Designs joins hands with Sonam’s Label to present a collection that beautifully blends intricate craftsmanship with contemporary silhouettes a seamless fusion of timeless tradition and fresh, modern energy.</p>

                        <p className="wow animate__animated animate__fadeInUp" data-wow-duration="1.2s" data-wow-delay="0.3s">Each piece tells a story of refinement, confidence, and individuality. From delicate hand-embroidered details to statement cuts that exude effortless charm, every design is crafted to bring out your inner radiance. Luxurious textures, rich hues, and exquisite finishing come together to embody Adhyata’s artisanal legacy and Sonam’s modern aesthetic. Whether it’s an intimate gathering, a festive celebration, or a special moment worth remembering, these creations are made to move with you and make you shine a perfect harmony of tradition and trend.</p>
                    </div>
                </div>

            </div>
        </div>
    </section>
    </>
  )
}
