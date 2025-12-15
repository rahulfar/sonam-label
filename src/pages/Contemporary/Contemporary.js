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

export default function Contemporary() {
    const subheadData = {
      image: '../image/contemporary-banner.webp',
      heading: 'Contemporary Couture Rooted in Indian Heritage',
      pagename: 'Contemporary',
    }


    const headdata = {
        title: "Where Heritage Meets Modern Elegance",
        heading: "The Art of Contemporary Indian Fashion",
        description:"At Sonam Label, contemporary fashion emerges through refined silhouettes, intricate craftsmanship, and a modern design language shaped by Indian artistry. Each look blends subtle embellishments, fluid structure, and timeless hues tailored for today’s confident woman. Created for comfort and versatility, our Contemporary Edit lets you express individuality with effortless elegance, making every moment feel beautifully intentional and crafted to honor your unique style journey.",
        buttonText: "Learn More",
        link: "",
    };


    const haldiimage = [
        { src: "../image/contemporary-img-1.webp", alt: "Contemporary" },
        { src: "../image/contemporary-img-2.webp", alt: "Contemporary" },
        { src: "../image/contemporary-img-3.webp", alt: "Contemporary" },
    ];


    const haldiService = {
      tagline: "Contemporary Collection",
      heading: "The New Age of Effortless Elegance",
      image: "/image/contemporary-service.webp",
      accordions: [
        {
          title: "Modern Glamour, Redefined",
          description:"Every ensemble reflects meticulous craftsmanship with hand embroidery, metallic accents, and layered textures, creating a youthful, expressive, & distinctly Sonam aesthetic."
        },
        {
          title: "Artful Embroidery & Luxe Textures",
          description:"Every ensemble reflects meticulous craftsmanship with hand embroidery, metallic accents, and layered textures, creating a youthful, expressive, & distinctly Sonam aesthetic."
        },
        {
          title: "Effortlessly Statement-Making",
          description:"Every ensemble reflects meticulous craftsmanship with hand embroidery, metallic accents, and layered textures, creating a youthful, expressive, & distinctly Sonam aesthetic."
        },
        {
          title: "Designed for Celebrations & Beyond",
          description:"Every ensemble reflects meticulous craftsmanship with hand embroidery, metallic accents, and layered textures, creating a youthful, expressive, & distinctly Sonam aesthetic."
        },
        {
          title: "The Sonam Signature",
          description:"Every ensemble reflects meticulous craftsmanship with hand embroidery, metallic accents, and layered textures, creating a youthful, expressive, & distinctly Sonam aesthetic."
        },
      ]
    };


    const haldigallery = [
        { src: "../image/contempgallery-1.webp"},
        { src: "../image/contempgallery-2.webp"},
        { src: "../image/contempgallery-3.webp"},
        { src: "../image/contempgallery-4.webp"},
        { src: "../image/contempgallery-5.webp"},
    ];


    const haldiCraft = {
      heading: "Where Fresh Design Finds Its Rhythm",
      description:"Where fresh design meets effortless sophistication, Sonam Label’s contemporary edit redefines modern Indian fashion with fluid silhouettes, subtle textures, and thoughtfully crafted details. Each piece is tailored for versatility, comfort, and expressive style—allowing you to move with confidence and ease. Designed for today’s woman who values elegance, individuality, and beautifully refined simplicity always."
    };


    const haldiInsta = [
      {image: "/image/contempinsta-1.webp"},
      {image: "/image/contempinsta-2.webp"},
      {image: "/image/contempinsta-3.webp"},
      {image: "/image/contempinsta-4.webp"},
      {image: "/image/contempinsta-5.webp"},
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
