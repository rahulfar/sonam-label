import React, { useState } from "react";
import { Accordion, Card } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function DynamicFaq({ dynamicFaq }) {
  const [activeKey, setActiveKey] = useState("0");
  const handleToggle = (key) => {
    setActiveKey(activeKey === key ? null : key);
  };

  return (
    <>
      <section className="faq-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-md-4">
              <div className="faq-side-content">
                <h2 className="heading">{dynamicFaq?.heading}</h2>
                <p>{dynamicFaq?.description}</p>
                <Link to={dynamicFaq?.link} className="default-btn red-default">
                  {dynamicFaq?.buttonText}
                </Link>
              </div>
            </div>

            <div className="col-lg-8 col-md-8">
              <Accordion activeKey={activeKey} className="service-accord">
                {dynamicFaq?.accordions?.map((item, index) => (
                  <Card
                    key={index}
                    className={activeKey === String(index) ? "active" : ""}
                  >
                    <Card.Header>
                      <Accordion.Item eventKey={String(index)}>
                        <Accordion.Header
                          as="span"
                          onClick={() => handleToggle(String(index))}
                        >
                          {item.title}
                        </Accordion.Header>
                        <Accordion.Body>
                          <p>{item.description}</p>
                        </Accordion.Body>
                      </Accordion.Item>
                    </Card.Header>
                  </Card>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
