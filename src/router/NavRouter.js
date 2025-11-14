import ScrollToTop from "../hooks/ScrollToTop";
import UserLayout from "./UserLayout";
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from "../pages/Home/Home"

export default function NavRouter() {
  return (
    <>
    <ScrollToTop />
    <Routes> 
        <Route path="/" element={<UserLayout />}>
            <Route index element={<Home />} />
        </Route>

        {/* Routes without footer*/}
        <Route element={<UserLayout footerHide="footer-hider" />}>
          {/* <Route path="404" element={<Error/>} />
          <Route path="*" element={<Navigate to={"/404"}/> }/>
          <Route path="thankyou" element={<Thankyou />} /> */}
        </Route>
    </Routes>
    </>
  )
}
