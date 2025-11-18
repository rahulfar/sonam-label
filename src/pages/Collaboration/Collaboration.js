import React from 'react'
import Pagebanner from '../../component/Pagebanner'

export default function Collaboration() {
    const bannerData = {
      image: '../image/collaboration-banner.webp',
      title: 'World of Sonam Label’s',
      heading: 'Collaborations',
      pagename: 'Collaboration',
    }

  return (
    <>
      <Pagebanner bannerData={bannerData}/>

    </>
  )
}
