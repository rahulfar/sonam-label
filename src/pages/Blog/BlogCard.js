import React from 'react'
import { Link } from 'react-router-dom'

export default function BlogCard() {
  return (
    <>
    <section className="blogpage">
        <div className="container">
            <div className="row">

                <div className="col-lg-12">
                    <h1 className="heading center-heading">Our Blogs</h1>

                    <div className="blogcard-row">
                        <div className="bloglist-box">
                            <Link to={"/blog-detail"}>
                                <div>
                                    <img src="/image/blogpost-1.webp" loading="lazy" className="img-responsive" alt="Blog"/>
                                </div>
                                <span>Top Bridal Lehenga Trends for Current Year</span>
                                <p>2025 brides are rewriting the bridal rulebook mixing tradition with modern flair. From bold colors to unique details, here are the top bridal lehenga trends to inspire your dream look.</p>
                            </Link>
                        </div>

                        <div className="bloglist-box">
                            <Link to={"/blog-detail"}>
                                <div>
                                    <img src="/image/blogpost-2.webp" loading="lazy" className="img-responsive" alt="Blog"/>
                                </div>
                                <span>How to Choose the Perfect Bridal Lehenga for Your Body Type</span>
                                <p>Finding the perfect bridal lehenga is about choosing a silhouette that flatters your body type and boosts your confidence, not just the color or design.</p>
                            </Link>
                        </div>

                        <div className="bloglist-box">
                            <Link to={"/blog-detail"}>
                                <div>
                                    <img src="/image/blogpost-3.webp" loading="lazy" className="img-responsive" alt="Blog"/>
                                </div>
                                <span>Bridal Lehenga vs Saree: What’s Better for Your Wedding Day?</span>
                                <p>Choosing between a lehenga and a saree comes down to style, comfort, and tradition—lehengas offer modern glam, while sarees bring timeless elegance.</p>
                            </Link>
                        </div>

                        <div className="bloglist-box">
                            <Link to={"/blog-detail"}>
                                <div>
                                    <img src="/image/blogpost-4.webp" loading="lazy" className="img-responsive" alt="Blog"/>
                                </div>
                                <span>10 Must-Know Tips Before Buying Your Bridal Lehenga</span>
                                <p>Buying your bridal lehenga? Don’t miss these 10 quick tips to make the right choice with style and confidence.</p>
                            </Link>
                        </div>

                        <div className="bloglist-box">
                            <Link to={"/blog-detail"}>
                                <div>
                                    <img src="/image/blogpost-5.webp" loading="lazy" className="img-responsive" alt="Blog"/>
                                </div>
                                <span>Best Places to Buy Bridal Lehengas in (City/Region)</span>
                                <p>Looking for the perfect bridal lehenga in (City/Region)? Here are the top places that offer stunning designs, quality craftsmanship, and something for every budget.</p>
                            </Link>
                        </div>

                        <div className="bloglist-box">
                            <Link to={"/blog-detail"}>
                                <div>
                                    <img src="/image/blogpost-6.webp" loading="lazy" className="img-responsive" alt="Blog"/>
                                </div>
                                <span>Luxury Bridal Lehengas Worth the Splurge in Year 2025</span>
                                <p>Dreaming of a statement bridal look? These luxury lehengas of 2025 are worth every penny for their exquisite craftsmanship, rich fabrics, and timeless appeal.</p>
                            </Link>
                        </div>
                    </div>

                    <div className='text-center'>
                        <Link className="default-btn red-default">View More</Link>
                    </div>
                </div> 

            </div>
        </div>
    </section>
    </>
  )
}
