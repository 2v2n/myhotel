import React, { useState, useEffect } from 'react'
import { Spinner, Alert, Carousel, Container, Row, Col } from 'react-bootstrap'
import HeroCarousel from './HeroCarousel'
import BookingForm from './BookingForm'

const Hero = ({ 
        src='/data/hero.json', 
        fade=true, 
        height='85vh', 
        interval=4000, 
        controls=true,
        indicators=true, 
        pause = 'hover' }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  
   useEffect(()=>{
      const ctrl = new AbortController();
      (async ()=>{
        try{  
          setLoading(true);  
          const res = await fetch(src, { signal: ctrl.signal, cache: "no-store"});
          if(!res.ok) throw new Error(`HTTP ${res.status}`);
          const dt =await res.json();
          if(!Array.isArray(dt)) throw new Error("JSON파일이 배열이 아닙니다.");
          setItems(dt);
        }catch(e) {
          if(e.name !== "AbortError") setErr(e.message || String(e));
        }finally{
          setLoading(false); 
        }
      })();
      return () => ctrl.abort();
    }, [src]);

  if(loading) return <Spinner />;
  if(err) return <Alert variant="danger">{err}</Alert>;

  return (
      <section style={{ height }} className="position-relative">
          <Carousel
              fade = {fade}
              controls = {controls}
              indicators = {indicators}
              interval = {interval}
              pause = {pause}
              touch
              className="h-100 hero"
          >
            {
              items.map((s, i)=>(
                <Carousel.Item key={s.id??i} 
                               style={{height}}
                >
                   <HeroCarousel item={s} height={height} />
                </Carousel.Item>      
              ))
            }             
          </Carousel>
          <div className="position-absolute top-0 start-0 w-100 h-100"
               style={{ zIndex: 99, pointerEvents:'none'}}
          >
            <Container className='h-100'>
               <Row className="h-100">
                  <Col xs={12}
                       md={{ span: 5, offset: 7}}
                       className="d-flex align-items-start justify-content-end pt-5"
                       style={{ pointerEvents: 'auto'}}
                  ><BookingForm /></Col>     
               </Row>
            </Container>
          </div>
          
      </section> 
      
  )
}

export default Hero