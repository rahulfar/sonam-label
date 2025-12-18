import { Link } from "react-router-dom";
import Icons from "../myIcon/Icons";
import React from 'react'

export default function Footer({footerHide}) {
  return (
    <>
    <footer className={`footer ${footerHide || ""}`}>
        <div className="container">
            <div className="row">               
                <div className="col-lg-12">
                    <div className="row">
                        <div className="col-lg-3 col-md-3 col-12">
                            <div className="footer-logo">
                                <div>
                                  <img src="/image/logo.webp" className="img-responsive" alt="Logo" loading="lazy"/>
                                </div>

                                <div>
                                  <label className="footer-linkhead">Enquire</label>
                                  <ul className="footer-info">
                                      <li><Link to="mailto:info@sonamlabel.com">info@sonamlabel.com</Link></li>
                                      <li><Link to="tel:+919552221979">(+91) 955 222 1979</Link></li>
                                  </ul>
                                </div>

                                <div>
                                  <label className="footer-linkhead">Office</label>
                                  <p>Lodha Belmondo, Tower 11, Pune, Maharashtra</p>
                                </div>
                            </div> 
                        </div>

                        <div className="col-lg-3 col-md-3 col-6">
                            <label className="footer-linkhead">Quick Links</label>
                            <ul className="footer-links">
                              <li><Link to={"/about"}>About</Link></li>
                              <li><Link to={"/collaboration"}>Collaborations</Link></li>
                              <li><Link to={"/craft-preservation"}>Craft Preservation</Link></li>
                              <li><Link to={"/our-process"}>Our Process</Link></li>
                              {/* <li><Link>Occasion</Link></li> */}
                              <li><Link to={"/blog"}>Blog</Link></li>
                              <li><Link to={"/contact"}>Contact</Link></li>
                            </ul>
                        </div>

                        <div className="col-lg-3 col-md-3 col-6">
                            <label className="footer-linkhead">Collections</label>
                            <ul className="footer-links">
                              <li><Link to={"/contemporary"}>Contemporary</Link></li>
                              <li><Link>Festive</Link></li>
                              <li><Link to={"/haldi"}>Haldi</Link></li>
                              <li><Link to={"/mehandi"}>Mehandi</Link></li>
                              <li><Link to={"/sangeet"}>Sangeet</Link></li>
                              <li><Link>Wedding</Link></li>
                            </ul>
                        </div>

                        <div className="col-lg-3 col-md-3 col-12">
                            <div className="footer-subscribe">
                                <label className="footer-linkhead">Stay in the loop!</label>
                                <p>Get our monthly newsletter and special subscriber offers sent right to your inbox.</p>
                                <form>
                                  <input className="form-control" name="email" type="email" placeholder="Email Address" />
                                  <Link className="default-btn red-default">Subscribe Now</Link>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

         <ul className="footer-social">
            <li><Link to={"https://www.facebook.com/profile.php?id=61561567174333"} target="_blank" aria-label="Facebook"><Icons name="facebook"/></Link></li>
            <li><Link to={"https://www.instagram.com/sonamslabel"} target="_blank" aria-label="instagram"><Icons name="instagram"/></Link></li>
            <li><Link to={"https://www.pinterest.com/sonamlabel"} target="_blank" aria-label="pinterest"><Icons name="pinterest"/></Link></li>
            <li><Link to={"https://www.youtube.com/@SonamLabel"} target="_blank" aria-label="youtube"><Icons name="youtube"/></Link></li>
          </ul>
          
          <p className="footer-copyright">© 2025 All rights reserved by <span>Sonam Label</span></p>
      </footer>
    </>
  )
}
