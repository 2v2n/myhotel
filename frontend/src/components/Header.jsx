import React from 'react'
// import {Link} from 'react-router-dom'
import {Container, Row, Col} from 'react-bootstrap'
import { MdOutlineEmail } from "react-icons/md";
import { FiPhoneIncoming } from "react-icons/fi";
import { FaFacebookSquare, FaTwitterSquare, FaInstagramSquare, FaLine } from "react-icons/fa";
import { Link } from 'react-router';
import { RiSearchLine } from "react-icons/ri";
import LanguageSelecter from './LanguageSelecter';
import Navigation from './Navigation';
const Header = () => {

  return (
    <header className='header-section'>
        <div className="top-nav">
            <Container>
                <Row>
                    <Col lg="6">
                        <ul className="tn-left">
                            <li>
                                <FiPhoneIncoming className='icon' /> 1588-1588
                            </li>
                            <li>
                                <MdOutlineEmail className='icon' /> contact2me@hotel.com
                            </li>
                        </ul>
                    </Col>
                    <Col lg="6">
                        <div className="tn-right">
                            <div className="top-social">
                                <a href="javascript:void(0)" target='_blank'><FaFacebookSquare /></a>
                                <a href="javascript:void(0)" target='_blank'><FaTwitterSquare /></a>
                                <a href="javascript:void(0)" target='_blank'><FaInstagramSquare /></a>
                                <a href="javascript:void(0)" target='_blank'><FaLine /></a>
                            </div>
                            <Link to="/rooms" className='bk-btn'>Booking Now</Link>
                            <LanguageSelecter />
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
        <div className="menu-item">
            <Container>
            <Row>
                <Col lg="2" >
                    <Link to='/' className='logo w-100 text-center text-lg-start'><a href="#">logo</a></Link>
                </Col>
                <Col lg="10">
                <div className="nav-menu text-center text-lg-end">
                    <Navigation />
                    <div className="nav-right search-switch">
                        <form action="#" method="get" className='col-12 col-lg-6 ms-auto'>
                            <div className="input-group">
                                <input type="text" name="search" id="search" className='form-control' />
                                <div className="input-group-text" id='input-group-text'>
                                    <RiSearchLine/>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
                </Col>
            </Row>
            </Container>
        </div>
    </header>
  )
}

export default Header