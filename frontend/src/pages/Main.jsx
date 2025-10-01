import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import Hero from '../components/Hero'

const Main = () => {
  return (
    <Container fluid>
       <Row>
         <Hero
            fade = {true}
            height = "85vh"
            interval = "4000"
            controls = {true}
            indicators = {true}
            pause = "hover"
            src = '/data/hero.json'
         />
       </Row>
    </Container>  
  )
}

export default Main