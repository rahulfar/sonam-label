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
                                <img src="/image/blogpost-1.webp" loading="lazy" className="img-responsive" alt="Blog"/>
                                <span>Top Bridal Lehenga Trends for Current Year</span>
                                <p>2025 brides are rewriting the bridal rulebook mixing tradition with modern flair. From bold colors to unique details, here are the top bridal lehenga trends to inspire your dream look.</p>
                            </Link>
                        </div>

                        <div className="bloglist-box">
                            <Link to={"/blog-detail"}>
                                <img src="/image/blogpost-2.webp" loading="lazy" className="img-responsive" alt="Blog"/>
                                <span>How to Choose the Perfect Bridal Lehenga for Your Body Type</span>
                                <p>Finding the perfect bridal lehenga is about choosing a silhouette that flatters your body type and boosts your confidence, not just the color or design.</p>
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
