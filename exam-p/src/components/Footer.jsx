import React from 'react'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Form from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button'

import {FaRobot,FaFacebook, FaInstagram,FaTwitter,FaEnvelope} from 'react-icons/fa'

function Footer() {

    return (

        <div className="container-fluid bg-dark text-white p-5 mt-5">
            <Container>
                <Row>
                    <Col lg={5} md={6} className="mb-4">
                        <h3 className="fw-bold">
                            <FaRobot className="me-2" />
                            FUTURAMA
                        </h3>
                        <p>
                            Explore the amazing world of Futurama.
                            Discover your favourite episodes and stories.
                        </p>

                        <p>
                            Built using React and Redux Toolkit.
                        </p>

                    </Col>

                    <Col lg={2} md={6} className="mb-4">

                        <h5>Quick Links</h5>

                        <p>Home</p>
                        <p>Episodes</p>
                        <p>About</p>

                    </Col>

                    <Col lg={2} md={6} className="mb-4">

                        <h5>Technologies</h5>

                        <p>React</p>
                        <p>Redux Toolkit</p>
                        <p>Bootstrap</p>

                    </Col>

                    <Col lg={3} md={6} className="mb-4">

                        <h5>Subscribe</h5>

                        <Form className="d-flex">

                            <Form.Control
                                type="email"
                                placeholder="Enter Email"
                            />

                            <Button variant="warning">
                                <FaEnvelope />
                            </Button>

                        </Form>

                        <div className="d-flex justify-content-between mt-4 fs-4">

                            <FaFacebook />
                            <FaInstagram />
                            <FaTwitter />

                        </div>

                    </Col>

                </Row>

                <hr />

                <Row>

                    <Col className="text-center">

                        <p className="mb-0">
                            © 2026 Futurama Episodes. All Rights Reserved.
                        </p>

                    </Col>

                </Row>

            </Container>

        </div>

    )
}

export default Footer