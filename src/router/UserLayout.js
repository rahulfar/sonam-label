
import Header from '../component/Header';
import Footer from '../component/Footer';
import { Outlet } from 'react-router-dom';
import React from 'react';

export default function UserLayout({footerHide}) {
  return (
    <>
      <Header/>
      <main>
          <Outlet />
      </main>
      <Footer footerHide={footerHide}/>
    </>
  )
}
