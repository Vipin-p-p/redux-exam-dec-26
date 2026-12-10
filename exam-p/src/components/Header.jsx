import React from 'react'
import Container from 'react-bootstrap/Container'
import Navbar from 'react-bootstrap/Navbar'
import Nav from 'react-bootstrap/Nav'
import Form from 'react-bootstrap/Form'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { FaRobot, FaSearch } from 'react-icons/fa'
import { searchEpisode } from '../redux/slices/episodeslice'

function Header() {

    const dispatch = useDispatch()

    return (
        <Navbar bg="dark" variant="dark" expand="lg" fixed="top">

            <Container>

                <Navbar.Brand as={Link} to="/">
                    <FaRobot className="me-2" />
                    FUTURAMA
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="navbar" />

                <Navbar.Collapse id="navbar">

                    <Nav className="ms-auto align-items-center">

                        <Nav.Link as={Link} to="/">
                            HOME
                        </Nav.Link>

                        <Form className="d-flex ms-lg-3">

                            <Form.Control
                                type="text"
                                placeholder="Search Episodes"
                                onChange={(e) =>
                                    dispatch(searchEpisode(e.target.value))
                                }
                            />

                            <button className="btn btn-warning ms-2" type="button">
                                <FaSearch />
                            </button>

                        </Form>

                    </Nav>

                </Navbar.Collapse>

            </Container>

        </Navbar>
    )
}

export default Header