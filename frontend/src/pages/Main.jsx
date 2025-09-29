import React from 'react'
import {Container, Row, Col} from 'react-bootstrap'
import Hero from '../components/Hero'

const Main = () => {
  return (
    <Container fluid>
      <Row>
        <Col>
          <Hero />
        </Col>
      </Row>
    </Container>
  )
}

export default Main