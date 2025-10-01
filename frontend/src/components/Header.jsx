import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Container, Row, Col, Dropdown, DropdownButton } from 'react-bootstrap'
import { MdPermPhoneMsg,  MdEmail } from "react-icons/md";
import { RiFacebookFill, RiTwitterXFill, RiKakaoTalkFill, RiInstagramFill, RiSearchLine } from "react-icons/ri";
import LanguageSelector from './LanguageSelector';
import Navigation from './Navigation';
const langs = [
    { iso2: "KR" , label: "Korean"},
    { iso2: "JP" , label: "Japan"},
    { iso2: "CN" , label: "Chinese"},
    { iso2: "US" , label: "English"}
]

const Header = () => {
  const [ language, setLanguage ] = useState("Korean"); 
  return (
    <header className="header-section">
        <div className='top-nav'>
           <Container>
              <Row>
                 <Col lg="6">
                    <ul className="tn-left">
                        <li>
                           <MdPermPhoneMsg  className="icon" /> 1588 1818
                        </li>
                        <li>
                            <MdEmail  className="icon" /> myhotel@gmail.com
                        </li>
                    </ul>
                 </Col>
                 <Col lg="6">
                    <div className="tn-right">
                        <div className="top-social">
                            <a href="#" target="_blank"><RiFacebookFill /></a>
                            <a href="#" target="_blank"><RiTwitterXFill /></a>
                            <a href="#" target="_blank"><RiKakaoTalkFill /></a>
                            <a href="#" target="_blank"><RiInstagramFill /></a>
                        </div>
                        <Link to="/rooms" className="bk-btn">Booking Now</Link>
                        <div className="language-option">
                            <LanguageSelector />
                        </div>
                    </div>
                 </Col>
              </Row>
           </Container>
        </div>
        <div className="menu-item">
            <Container>
                <Row>
                    <Col lg="2">
                       <Link to="/"><h1 className="logo">MyHotel <span>.</span></h1></Link>
                    </Col>
                    <Col lg="10">
                       <div className="nav-menu">
                          <Navigation />
                          <div className="nav-right search-switch">
                              <RiSearchLine />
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