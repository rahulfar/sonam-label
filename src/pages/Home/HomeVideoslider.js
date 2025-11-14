import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Icons from "../../myIcon/Icons";
import Slider from "react-slick";

export default function HomeVideoslider() {
  const sliderRef = useRef(null);
  const [progress, setProgress] = useState(0);

    const sliderData = [
        {
            image: "/image/videothumb-1.webp",
            description: "Sonams Label Was Featured In Bigg Boss 17 Ft. Sana Raees Khan",
            title: "Bb17 X Sonams Label",
            link: "#",
        },
        {
            image: "/image/videothumb-2.webp",
            description: "Sonams Label Was Featured In Bigg Boss 17 Ft. Sana Raees Khan",
            title: "Engagement Ceremony",
            link: "#",
        },
        {
            image: "/image/videothumb-3.webp",
            description: "Sonams Label Was Featured In Bigg Boss 17 Ft. Sana Raees Khan",
            title: "Phere Ceremony",
            link: "#",
        },
        {
            image: "/image/videothumb-4.webp",
            description: "Sonams Label Was Featured In Bigg Boss 17 Ft. Sana Raees Khan",
            title: "The Big Awards",
            link: "#",
        },
        {
            image: "/image/videothumb-2.webp",
            description: "Sonams Label Was Featured In Bigg Boss 17 Ft. Sana Raees Khan",
            title: "Engagement Ceremony",
            link: "#",
        },
    ];


  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 1500,     
    slidesToShow: 4,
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
    <section className="home-videoslider bodygap">
        <h4 className="heading center-heading">Treasured Moments, Timeless Words</h4>
        
        <Slider {...settings} ref={sliderRef}>
            {sliderData.map((item, index) => (
            <div key={index}>
                <div className="videoslider-box">
                    <img src={item.image} className="img-responsive" alt="video" loading="lazy"/>
                    <div className="videoslider-inner">
                        <p>{item.description}</p>
                        <div>
                            <span>{item.title}</span>
                            <Link to={item.link}><img src="/image/playicon.webp" alt="play"/></Link>
                        </div>
                    </div>
                </div>
            </div>
            ))}
        </Slider>

        <div className="exclusive-controls">
            <div className="slider-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(progress)} style={{
                backgroundSize: `${progress}% 100%`,
                transition: `background-size ${settings.speed}ms ease`, }}>
                <span className="slider__label sr-only"></span>
            </div>
        </div>

        <div className="default-arrowleft" onClick={handlePrev}><Icons name="arrowLeft" /></div>
        <div className="default-arrowright" onClick={handleNext}><Icons name="arrowRight" /></div>
    </section>
    </>
  )
}
