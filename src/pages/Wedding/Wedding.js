import React from 'react'
import Subheader from '../../component/Subheader'
import HaldiHead from '../Haldi/HaldiHead';
import HaldiBook from '../Haldi/HaldiBook';
import HaldiGallery from '../Haldi/HaldiGallery';
import HaldiCraft from '../Haldi/HaldiCraft';
import HaldiInstagram from '../Haldi/HaldiInstagram';
import WeddingTradition from './WeddingTradition';
import WeddingTab from './WeddingTab';
import WeddingEmotion from './WeddingEmotion';

export default function Wedding() {
    const subheadData = {
      image: '../image/wedding-banner.webp',
      heading: 'Celebrate Your Wedding Story With Couture Made Just for You',
      pagename: 'Wedding',
    }


    const headdata = {
        title: "Crafting Weddings That Tell Your Love Story",
        heading: "Crafting Moments That Last Forever",
        description:"Your wedding day deserves artistry that feels deeply personal and beautifully timeless. At Sonam Label, we craft bridal ensembles that celebrate your story through refined silhouettes, intricate hand-embellished details, and couture-level finishing. Every piece is thoughtfully designed to honour tradition while embracing contemporary elegance, ensuring you feel radiant, confident, and utterly yourself as you step into one of life’s most cherished moments.",
        buttonText: "Learn More",
        link: "",
    };


    const haldigallery = [
        { src: "../image/weddinggallery-1.webp"},
        { src: "../image/weddinggallery-2.webp"},
        { src: "../image/weddinggallery-3.webp"},
        { src: "../image/weddinggallery-4.webp"},
        { src: "../image/weddinggallery-5.webp"},
    ];


    const haldiCraft = {
      heading: "Luxury Bridal Wear for Every Bride",
      description:"At Sonam Label, every bride is invited into a world where timeless craftsmanship meets contemporary elegance. Each gown is thoughtfully made with luxurious fabrics, graceful drapes, and exquisite detailing designed to flatter, comfort, and empower you. Whether you walk down the aisle or celebrate with loved ones, our bridal wear brings forward your natural radiance and makes every moment feel like a cherished memory."
    };


    const haldiInsta = [
      {image: "/image/weddinginsta-1.webp"},
      {image: "/image/weddinginsta-2.webp"},
      {image: "/image/weddinginsta-3.webp"},
      {image: "/image/weddinginsta-4.webp"},
      {image: "/image/weddinginsta-5.webp"},
    ];

  return (
    <>
    <Subheader subheadData={subheadData}/>
    <HaldiHead headdata={headdata}/>
    <WeddingTradition/>
    <WeddingTab/>
    <WeddingEmotion/>
    <HaldiBook/>
    <HaldiGallery haldigallery={haldigallery}/>
    <HaldiCraft haldiCraft={haldiCraft}/>
    <HaldiInstagram haldiInsta={haldiInsta}/>
    </>
  )
}