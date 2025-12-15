import React from 'react'
import Subheader from '../../component/Subheader'
import HaldiHead from '../Haldi/HaldiHead';
import HaldiImage from '../Haldi/HaldiImage';
import HaldiBook from '../Haldi/HaldiBook';
import HaldiGallery from '../Haldi/HaldiGallery';
import HaldiCraft from '../Haldi/HaldiCraft';
import HaldiInstagram from '../Haldi/HaldiInstagram';
import HaldiLogoslider from '../Haldi/HaldiLogoslider';
import HaldiService from '../Haldi/HaldiService';

export default function Sangeet() {
    const subheadData = {
      image: '../image/sangeet-banner.webp',
      heading: 'Sangeet Styles That Blend Luxury, Comfort, & Celebration',
      pagename: 'Sangeet',
    }


    const headdata = {
        title: "celebrate the rhythm of sangeet style",
        heading: "Designed For Joyful Movement",
        description:"At Sonam Label, Sangeet fashion comes alive through dynamic silhouettes crafted for effortless movement. Each ensemble blends artisanal craftsmanship with modern charm, offering fluid drapes, rhythmic embellishments, and vibrant hues inspired by celebration. Thoughtfully tailored for comfort and elegance, our Sangeet edit ensures you feel radiant, confident, and beautifully in sync with every beat of your special night, creating memories that last forever always.",
        buttonText: "Learn More",
        link: "",
    };


    const haldiimage = [
        { src: "../image/sangeet-img-1.webp", alt: "sangeet" },
        { src: "../image/sangeet-img-2.webp", alt: "sangeet" },
        { src: "../image/sangeet-img-3.webp", alt: "sangeet" }
    ];


    const haldiService = {
      tagline: "The Sangeet Collection",
      heading: "Graceful Fashion for Festive Nights",
      image: "/image/sangeet-service.webp",
      accordions: [
        {
          title: "Curated Sangeet Looks",
          description:"Our stylists curate accessories, tones, and finishes that elevate your Sangeet outfit, ensuring you look radiant and perfectly styled under vibrant lights."
        },
        {
          title: "Dance-Ready Styling & Accessories",
          description:"Our stylists curate accessories, tones, and finishes that elevate your Sangeet outfit, ensuring you look radiant and perfectly styled under vibrant lights."
        },
        {
          title: "Bride-Focused Silhouettes",
          description:"Our stylists curate accessories, tones, and finishes that elevate your Sangeet outfit, ensuring you look radiant and perfectly styled under vibrant lights."
        },
        {
          title: "Trousseau Mini-Curation",
          description:"Our stylists curate accessories, tones, and finishes that elevate your Sangeet outfit, ensuring you look radiant and perfectly styled under vibrant lights."
        },
        {
          title: "Hand-Crafted Celebration Gifts",
          description:"Our stylists curate accessories, tones, and finishes that elevate your Sangeet outfit, ensuring you look radiant and perfectly styled under vibrant lights."
        },
      ]
    };


    const haldigallery = [
        { src: "../image/sangeetgallery-1.webp"},
        { src: "../image/sangeetgallery-2.webp"},
        { src: "../image/sangeetgallery-3.webp"},
        { src: "../image/sangeetgallery-4.webp"},
        { src: "../image/sangeetgallery-5.webp"},
    ];


    const haldiCraft = {
      heading: "Celebrating Every Sangeet Moment",
      description:"At Sonam Label, Sangeet style is envisioned for movement, joy, and radiant celebration. Each ensemble blends artisanal craftsmanship with contemporary elegance, featuring fluid drapes, shimmering accents, and silhouettes that flow effortlessly with every beat. Thoughtfully designed for comfort, confidence, and expressive rhythm, our Sangeet edit ensures you feel luminous, graceful, and beautifully connected to every moment of your musical night."
    };


    const haldiInsta = [
      {image: "/image/sangeetinsta-1.webp"},
      {image: "/image/sangeetinsta-2.webp"},
      {image: "/image/sangeetinsta-3.webp"},
      {image: "/image/sangeetinsta-4.webp"},
      {image: "/image/sangeetinsta-5.webp"},
    ];

  return (
    <>
    <Subheader subheadData={subheadData}/>
    <HaldiHead headdata={headdata}/>
    <HaldiImage haldiimage={haldiimage}/>
    <HaldiLogoslider/>
    <HaldiService haldiService={haldiService}/>
    <HaldiBook/>
    <HaldiGallery haldigallery={haldigallery}/>
    <HaldiCraft haldiCraft={haldiCraft}/>
    <HaldiInstagram haldiInsta={haldiInsta}/>
    </>
  )
}
