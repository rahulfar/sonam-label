import React from 'react'
import Nav from "react-bootstrap/Nav";
import Tab from "react-bootstrap/Tab";

export default function WeddingTab() {
  return (
    <>
     <section className="wedd-logotab">
        <div className="container">
            <div className="row justify-content-center"> 

                <div className="col-lg-10">
                    <Tab.Container defaultActiveKey="logo-tab1">
                        <Tab.Content className="logotab-content">
                            <Tab.Pane eventKey="logo-tab1">
                                <p>“Sonam Label is redefining contemporary Indian couture with meticulous craftsmanship and personalised artistry bringing timeless bridal traditions to a global audience with modern elegance and heartfelt authenticity.”</p>
                            </Tab.Pane>

                            <Tab.Pane eventKey="logo-tab2">
                                <p>“Sonam Label is redefining contemporary Indian couture with meticulous craftsmanship and personalised artistry bringing timeless bridal traditions to a global audience with modern elegance and heartfelt authenticity.”</p>
                            </Tab.Pane>

                            <Tab.Pane eventKey="logo-tab3">
                                <p>“Sonam Label is redefining contemporary Indian couture with meticulous craftsmanship and personalised artistry bringing timeless bridal traditions to a global audience with modern elegance and heartfelt authenticity.”</p>
                            </Tab.Pane>

                            <Tab.Pane eventKey="logo-tab4">
                                <p>“Sonam Label is redefining contemporary Indian couture with meticulous craftsmanship and personalised artistry bringing timeless bridal traditions to a global audience with modern elegance and heartfelt authenticity.”</p>
                            </Tab.Pane>
                        </Tab.Content>

                        <Nav className="logotab-link">
                            <Nav.Item>
                                <Nav.Link eventKey="logo-tab1"> <img src="/image/tablogo-1.webp" alt="logo" loading="lazy"/> </Nav.Link>
                            </Nav.Item>
                            <Nav.Item>
                                <Nav.Link eventKey="logo-tab2"> <img src="/image/tablogo-2.webp" alt="logo" loading="lazy"/> </Nav.Link>
                            </Nav.Item>
                            <Nav.Item>
                                <Nav.Link eventKey="logo-tab3"> <img src="/image/tablogo-3.webp" alt="logo" loading="lazy"/> </Nav.Link>
                            </Nav.Item>
                            <Nav.Item>
                                <Nav.Link eventKey="logo-tab4"> <img src="/image/tablogo-4.webp" alt="logo" loading="lazy"/> </Nav.Link>
                            </Nav.Item>
                        </Nav>
                    </Tab.Container>
                </div>

            </div> 
        </div>
    </section>
    </>
  )
}
