import React from 'react'
import Subheader from '../../component/Subheader'
import HaldiHead from './HaldiHead'
import HaldiImage from './HaldiImage';
import HaldiBook from './HaldiBook';
import HaldiGallery from './HaldiGallery';
import HaldiCraft from './HaldiCraft';
import HaldiInstagram from './HaldiInstagram';
import HaldiLogoslider from './HaldiLogoslider';
import HaldiService from './HaldiService';

export default function Haldi() {
    const subheadData = {
      image: '../image/haldi-banner.webp',
      heading: 'Handcrafted Beauty for Your Haldi Ceremony',
      pagename: 'Haldi',
    }


    const headdata = {
        title: "Celebrate Haldi Elegance",
        heading: "Vibrant Bridalwear, Thoughtfully Curated",
        description:"Sonam Label crafts elegant Haldi ensembles that blend modern style with timeless Indian artistry, featuring vibrant colours, graceful silhouettes, and delicate handcrafted details. Each outfit is made for comfort, movement, and a radiant bridal glow. Personalized styling and made-to-measure fits ensure every bride feels confident, celebrated, and beautifully connected to her cultural traditions. Every piece reflects care, creativity, and the spirit of Haldi ceremonies.",
        buttonText: "Learn More",
        link: "",
    };


    const haldiimage = [
        { src: "../image/haldi-img-1.webp", alt: "Haldi" },
        { src: "../image/haldi-img-2.webp", alt: "Haldi" },
        { src: "../image/haldi-img-3.webp", alt: "Haldi" }
    ];


    const haldiService = {
      tagline: "Haldi Essentials",
      heading: "Celebrate Haldi Traditions with Timeless Style",
      image: "/image/haldi-service.webp",
      accordions: [
        {
          title: "Curated Haldi Looks",
          description:"Enjoy personalised styling for your Haldi ceremony. Our stylist guides colour, accessory, & texture choices to highlight your radiance & complement your outfit."
        },
        {
          title: "Floral Accessory Edit",
          description:"Enjoy personalised styling for your Haldi ceremony. Our stylist guides colour, accessory, & texture choices to highlight your radiance & complement your outfit."
        },
        {
          title: "Bride-Focused Styling",
          description:"Enjoy personalised styling for your Haldi ceremony. Our stylist guides colour, accessory, & texture choices to highlight your radiance & complement your outfit."
        },
        {
          title: "Trousseau Mini-Curation",
          description:"Enjoy personalised styling for your Haldi ceremony. Our stylist guides colour, accessory, & texture choices to highlight your radiance & complement your outfit."
        },
        {
          title: "Hand-Packed Ritual Gifts",
          description:"Enjoy personalised styling for your Haldi ceremony. Our stylist guides colour, accessory, & texture choices to highlight your radiance & complement your outfit."
        },
      ]
    };


    const haldigallery = [
        { src: "../image/haldigallery-1.webp"},
        { src: "../image/haldigallery-2.webp"},
        { src: "../image/haldigallery-3.webp"},
        { src: "../image/haldigallery-4.webp"},
        { src: "../image/haldigallery-5.webp"},
    ];


    const haldiCraft = {
      heading: "Crafting Your Perfect Haldi Moment",
      description:"Your Haldi ceremony deserves an outfit that reflects joy, colour, and tradition. At Sonam Label, we create bespoke Haldi ensembles that blend modern design with timeless craftsmanship, tailored for comfort and radiant confidence. Every detail-from vibrant hues to artisanal accents-is thoughtfully curated to make your Haldi look unique, meaningful, and truly unforgettable. Ensuring each moment feels special and beautifully aligned with your celebration today."
    };


    const haldiInsta = [
      {image: "/image/haldiinsta-1.webp"},
      {image: "/image/haldiinsta-2.webp"},
      {image: "/image/haldiinsta-3.webp"},
      {image: "/image/haldiinsta-4.webp"},
      {image: "/image/haldiinsta-5.webp"},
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
