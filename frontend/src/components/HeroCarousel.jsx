import React, { useState, useEffect, useRef} from 'react'
import { Carousel, Col } from 'react-bootstrap'

const HeroCarousel = ({data = '/data/hero.json', height = '70vh', interval = 4000, controls = true, indicators = true, pause = 'hover', fade = true, className = ''}) => {
    const [slides, setSlides] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const nextImg = useRef(null);

    useEffect(() => {
        const ctrl = new AbortController();
        (async () => {
            try {
            setLoading(true);
            const res = await fetch(data, {signal: ctrl.signal, cache: 'no-store'});
            if(!res.ok) throw new Error(`HTTP ${res.status}`);
            const dt = await res.json();
            if(!Array.isArray(dt)) throw new Error('JSON 파일이 배열이 아닙니다');
            setSlides(dt);
            } catch(e) {
                if(e.name !== 'AbortError') setError(e.message || String(e))
            } finally {
                setLoading(false)
            }
        })();
        return () => ctrl.abort()
    }, [data])
    return (
    <section className={`position-relative ${className}`} style={{height, paddingLeft: 0, paddingRight: 0}}>
        <Carousel fade={fade} controls={controls} indicators={indicators} interval={interval} pause={pause} touch className='h-100'>
            {
                slides.map((s, idx) => 
                    <Carousel.Item key={s.id ?? idx} className='h-100'>
                        <div className="position-relative h-100">
                            <img src={s.url} alt={s.alt} className='d-block w-100 object-fit-cover' style={{height}} />
                        </div>
                    </Carousel.Item>
                )
            }
        </Carousel>
    </section>
  )
}

export default HeroCarousel