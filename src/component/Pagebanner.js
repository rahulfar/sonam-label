import { Link } from "react-router-dom";
import React from 'react'

export default function Pagebanner({bannerData}) {
  return (
    <>
    <div className="subheader pagebanner">
        <div className="subheader-text">
            <span>{bannerData.title}</span>
            <p className="subheader-head">{bannerData.heading}</p>
            <ul>
                <li><Link to={"/"}>Home</Link></li>
                <li> | </li>
                <li> {bannerData.pagename} </li>
            </ul>
        </div>

        <img src={bannerData.image} className="img-responsive" alt="banner"/>
    </div>
    </>
  )
}
