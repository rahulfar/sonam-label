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

export default function Mehandi() {
    const subheadData = {
      image: '../image/mehandi-banner.webp',
      heading: 'Vibrant Mehandi Looks Designed for Joyful Celebrations',
      pagename: 'Mehandi',
    }


    const headdata = {
        title: "Celebrate the Artistry of Mehandi Style",
        heading: "Radiant Bridalwear, Curated with Heart",
        description:"At Sonam Label, Mehandi elegance is reimagined through handcrafted ensembles that blend timeless artistry with modern allure. Each outfit features intricate embroidery, vibrant colour palettes, fluid drapes, and signature artisanal detailing—crafted to capture the joy and movement of your celebration. Thoughtfully designed for comfort, confidence, and a radiant bridal glow, our Mehandi edit ensures you feel beautifully yourself, effortlessly graceful, and truly celebrated on your special day.",
        buttonText: "Learn More",
        link: "",
    };


    const haldiimage = [
        { src: "../image/mehandi-img-1.webp", alt: "mehandi" },
        { src: "../image/mehandi-img-2.webp", alt: "mehandi" },
        { src: "../image/mehandi-img-3.webp", alt: "mehandi" },
    ];


    const haldiService = {
      tagline: "Mehandi Essentials",
      heading: "Embrace Tradition with Bold, Timeless Style",
      image: "/image/mehandi-service.webp",
      accordions: [
        {
          title: "Curated Mehandi Looks",
          description:"Enjoy personalised accessory styling to match your Mehandi look. From floral jewellery to statement pieces, our stylists guide you to harmonious colours, textures, & finishes."
        },
        {
          title: "Floral & Jewellery Styling",
          description:"Enjoy personalised accessory styling to match your Mehandi look. From floral jewellery to statement pieces, our stylists guide you to harmonious colours, textures, & finishes."
        },
        {
          title: "Bride-Focused Silhouettes",
          description:"Enjoy personalised accessory styling to match your Mehandi look. From floral jewellery to statement pieces, our stylists guide you to harmonious colours, textures, & finishes."
        },
        {
          title: "Trousseau Mini-Curation",
          description:"Enjoy personalised accessory styling to match your Mehandi look. From floral jewellery to statement pieces, our stylists guide you to harmonious colours, textures, & finishes."
        },
        {
          title: "Hand-Crafted Ritual Gifts",
          description:"Enjoy personalised accessory styling to match your Mehandi look. From floral jewellery to statement pieces, our stylists guide you to harmonious colours, textures, & finishes."
        },
      ]
    };


    const haldigallery = [
        { src: "../image/mehandigallery-1.webp"},
        { src: "../image/mehandigallery-2.webp"},
        { src: "../image/mehandigallery-3.webp"},
        { src: "../image/mehandigallery-4.webp"},
        { src: "../image/mehandigallery-5.webp"},
    ];


    const haldiCraft = {
      heading: "Elevating Every Mehandi Moment",
      description:"Your Mehandi ensemble should bring together joy, tradition, and comfort. At Sonam Label, we create bespoke pieces that honour cultural artistry with contemporary ease—featuring hand-embellished fabrics, graceful drapes, and exquisite detailing. Designed for movement, celebration, and your most memorable moments, each piece is crafted to make you feel radiant and truly yourself, reflecting beauty, confidence, and meaningful cultural expression."
    };


    const haldiInsta = [
      {image: "/image/mehandiinsta-1.webp"},
      {image: "/image/mehandiinsta-2.webp"},
      {image: "/image/mehandiinsta-3.webp"},
      {image: "/image/mehandiinsta-4.webp"},
      {image: "/image/mehandiinsta-5.webp"},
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
