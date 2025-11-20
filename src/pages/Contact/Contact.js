import React from 'react'
import Subheader from '../../component/Subheader'
import { Link } from "react-router-dom";

export default function Contact() {

    const subheadData = {
      image: '../image/contact-banner.webp',
      heading: 'Your Dream Ensemble Is Just a Conversation Away',
      pagename: 'Contact Us',
    }

    const indianStates = [
        "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
        "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
        "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
        "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
        "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
        "Uttar Pradesh", "Uttarakhand", "West Bengal",
        "Andaman and Nicobar Islands", "Chandigarh",
        "Dadra and Nagar Haveli and Daman and Diu", "Delhi (NCT)",
        "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
    ];

  return (
    <>
    <Subheader subheadData={subheadData}/>

    <section className="contactpage">
        <div className="container">
            <div className="row justify-content-center">

                <div className="col-lg-8 col-md-10">
                    <div className="contact-detail">
                        <h1 className="heading">Contact Us</h1>
                        <img src="/image/shape.webp" alt="shape" className='divider-shape' loading="lazy"/>
                        <p>From queries to couture - we’re here to help you shine, connect with us to bring your bridal story to life</p>
                        
                        <ul>
                            <li><img src="/image/phone.svg" alt="phone" loading="lazy"/>
                                <Link to="tel:+91 9552221979"> +91 955 222 1979</Link>
                            </li>
                            <li><img src="/image/mail.svg" alt="email" loading="lazy"/>
                                <Link to="mailto:info@sonamlabel.com">info@sonamlabel.com</Link>
                            </li>
                            <li><img src="/image/location.svg" alt="location" loading="lazy"/>
                                <span>Lodha Belmondo, Tower 11, Pune</span>
                            </li>   
                        </ul>
                    </div>

                    <form className="contact-form">
                        <div className="row">
                            <div className="col-lg-6 col-md-6">
                                <input required type="text" name="name" placeholder="First Name*" className="form-control" />
                            </div>

                            <div className="col-lg-6 col-md-6">
                                <input required type="text" name="lastname" placeholder="Last Name*" className="form-control" />
                            </div>

                            <div className="col-lg-6 col-md-6">
                                <input required name="email" type="email" placeholder="Email*" className="form-control" />
                            </div>

                            <div className="col-lg-6 col-md-6">
                                <input required name="mobile" type="tel" maxLength={10} placeholder="Phone*" className="form-control" />
                            </div>

                            <div className="col-lg-12">
                                <select required name="state" className="form-control">
                                    <option value="">Select State*</option>
                                    {indianStates.map((state, index) => (
                                        <option key={index} value={state}>{state}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-lg-12">
                                <textarea name="message" placeholder="Message" className="form-control" />
                            </div>

                            <div className="col-lg-12">
                                <button type="submit" className="default-btn red-default">submit Now
                                </button>
                            </div>
                        </div>
                    </form> 
                </div>

            </div>
        </div>
    </section>
    </>
  )
}
