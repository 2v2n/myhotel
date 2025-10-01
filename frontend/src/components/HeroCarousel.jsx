import React from 'react'
import { Carousel, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const HeroCarousel = ({item, height}) => {

  return (
          <div className="position-relative h-100">
           <img src={item.url}
                alt={item.alt}
                className="d-block w-100 h-100 object-fit-cover"
            />    
            {(item.title || item.contents)&&(
              <Carousel.Caption className="text-start"
                 style={{ top: '65%', transform: 'translateY(-50%) '}}>
                 {item.title && <h1 className="fw-bold" 
                                    style={{
                                       color:'#fff', 
                                       textShadow: '0 0 10px rgba(0,0,0,0.2)',
                                       letterSpacing:'-2px'}}>{item.title}</h1>}
                 {item.contents && <p style={{ 
                                         fontSize:'25px', 
                                         color:'#fff', 
                                         marginTop:'15px',
                                         marginBottom:'20px',
                                         fontWeight: 500,
                                         textShadow: '0 0 10px rgba(0,0,0,0.2)' }}>{item.contents}</p>}
                  {item.href && (
                     <Button variant="outline-light" 
                             as={Link} 
                             to={`/${String(item.href).replace(/^\/+/,'')}`} 
                             size='lg'
                             className="shadow"
                             style={{ paddingLeft:'40px', paddingRight: '40px'}}>
                        View Detail
                     </Button>
                  )}                        
              </Carousel.Caption>
            )}
        </div>     
  );
};

export default HeroCarousel