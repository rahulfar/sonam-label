import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Icons from "../../myIcon/Icons";
import Slider from "react-slick";

export default function HomeWedding() {
  const sliderRef = useRef(null);
  const [progress, setProgress] = useState(0);

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 1500,     
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: false,
    cssEase: "ease",
    beforeChange: (oldIndex, nextIndex) => {
      let totalSlides = 0;
      try {
        totalSlides =
          sliderRef.current &&
          sliderRef.current.innerSlider &&
          sliderRef.current.innerSlider.props &&
          sliderRef.current.innerSlider.props.children
            ? sliderRef.current.innerSlider.props.children.length
            : 0;
      } catch (e) {
        totalSlides = 0;
      }

      if (totalSlides <= 1) {
        setProgress(0);
        return;
      }

      const calc = (nextIndex / (totalSlides - 1)) * 100;
      setProgress(calc);
    },
  };

  const handlePrev = () => sliderRef.current && sliderRef.current.slickPrev();
  const handleNext = () => sliderRef.current && sliderRef.current.slickNext();


  return (
    <>
    <section className="home-wedding bodygap">
        <h4 className="heading">Curated Wedding Luxuries</h4>
        
        <Slider {...settings} ref={sliderRef}>
            <div>
                <div className="wedding-slider">
                    <img src="/image/wedding-slide-1.webp" className="img-responsive" alt="wedding" loading="lazy"/>
                    <div>
                        <h4 className="heading">Banno</h4>
                        <p>Customised bridal wear</p>
                        <Link className="default-btn">Consult Now</Link>
                    </div>
                </div>
            </div>

            <div>
                <div className="wedding-slider">
                    <img src="/image/wedding-slide-2.webp" className="img-responsive" alt="wedding" loading="lazy"/>
                    <div>
                        <h4 className="heading">Mittrika</h4>
                        <p>Customised bridal wear</p>
                        <Link className="default-btn">Consult Now</Link>
                    </div>
                </div>
            </div>

            <div>
                <div className="wedding-slider">
                    <img src="/image/wedding-slide-3.webp" className="img-responsive" alt="wedding" loading="lazy"/>
                    <div>
                        <h4 className="heading">Riwaayat</h4>
                        <p>Customised bridal wear</p>
                        <Link className="default-btn">Consult Now</Link>
                    </div>
                </div>
            </div>

            <div>
                <div className="wedding-slider">
                    <img src="/image/wedding-slide-2.webp" className="img-responsive" alt="wedding" loading="lazy"/>
                    <div>
                        <h4 className="heading">Mittrika</h4>
                        <p>Customised bridal wear</p>
                        <Link className="default-btn">Consult Now</Link>
                    </div>
                </div>
            </div>
        </Slider>

        <div className="exclusive-controls">
            <div className="slider-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(progress)} style={{
                backgroundSize: `${progress}% 100%`,
                transition: `background-size ${settings.speed}ms ease`, }}>
                <span className="slider__label sr-only">
                    {/* {Math.round(progress)}% completed */}
                </span>
            </div>
        </div>

        <div className="default-arrowleft" onClick={handlePrev}><Icons name="arrowLeft" /></div>
        <div className="default-arrowright" onClick={handleNext}><Icons name="arrowRight" /></div>
    </section>
    </>
  )
}
