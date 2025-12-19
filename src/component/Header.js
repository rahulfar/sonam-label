import { useEffect, useState, useCallback } from 'react'
import { Link } from "react-router-dom";
import React from 'react'

export default function Header() {
  const [isSticky, setIsSticky] = useState(false);

  const handleScroll = useCallback(() => {
    const heightFromTop = window.scrollY;
    setIsSticky(heightFromTop > 0);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <>
    <header className='header-main'>
      <div className='book-strip'>Book An in-Store or Video Appointment for Personalized Services!</div>

      <div className={`header-area ${isSticky ? 'stick' : ''}`}>
          <div className="container">
            <div className="row align-items-center">

              <div className="col-lg-5 col-md-5 mobile-menu">
                  <ul className="main-menu">
                    <li><Link to={"/about"}>About</Link></li>
                    <li><Link to={"/"}>Collection</Link></li>
                    <li><Link to={"/our-process"}>Our Process</Link></li>
                    <li><Link to={"/gifting"}>Gifting</Link></li>
                  </ul>
              </div>

              <div className="col-lg-2 col-md-2 col-sm-6 col-6">
                <div className="logo">
                  <Link to={"/"}><img src="/image/logo.webp" alt="Logo" /></Link>
                </div>
              </div>

              <div className="col-lg-5 col-md-5 col-sm-6 col-6">
                  <ul className="main-menu right-mainmenu">
                    <li><Link to={"/wedding"}><small>New</small>Wedding Closet</Link></li>
                    <li><Link to={"/collaboration"}>Collaboration</Link></li>
                    <li><Link to={"/contact"}>Appointment</Link></li>
                  </ul>

                  <div className="menu-toogle">
                    <div className="menu-line icon-top"></div>
                    <div className="menu-line icon-center"></div>
                    <div className="menu-line icon-bottom"></div>
                  </div>
              </div>

            </div>
          </div>
      </div>
    </header>
    </>
  )
}
