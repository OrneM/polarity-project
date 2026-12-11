import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { FaMapMarkerAlt, FaClock } from 'react-icons/fa';

const sedes = [
    {
        name: 'Sede San Justo',
        street: 'Arieta 3461',
        area: 'San Justo, La Matanza',
        region: 'Buenos Aires, Argentina',
        days: 'Lunes, martes y jueves',
        query: 'Arieta 3461, San Justo, La Matanza, Buenos Aires, Argentina'
    },
    {
        name: 'Sede Núñez',
        street: 'Av. Cabildo 3461',
        area: 'Núñez',
        region: 'CABA, Argentina',
        days: 'Miércoles y viernes',
        query: 'Av Cabildo 3461, Nuñez, CABA, Argentina'
    }
];

function Location() {
    return (
        <section id="location" className="bg-black text-white pb-0 mb-5">
            <Container fluid className="p-0">
                <h2 className="text-center mb-4 fw-bold"><span className="text-neon-gradient">VISITANOS</span></h2>
                {sedes.map((sede, idx) => (
                    <Row className="g-0" key={sede.name}>
                        <Col md={6} className={`d-flex align-items-center justify-content-center bg-dark p-5 ${idx % 2 === 1 ? 'order-md-2' : ''}`}>
                            <div>
                                <h3 className="mb-4 fw-bold text-neon-pink">{sede.name}</h3>
                                <div className="d-flex mb-3">
                                    <FaMapMarkerAlt className="fs-4 me-3 text-secondary" />
                                    <div>
                                        <h5 className="fw-bold">Dirección</h5>
                                        <p className="text-white-50">{sede.street}, {sede.area}<br />{sede.region}</p>
                                    </div>
                                </div>
                                <div className="d-flex">
                                    <FaClock className="fs-4 me-3 text-secondary" />
                                    <div>
                                        <h5 className="fw-bold">Horarios</h5>
                                        <p className="text-white-50 mb-0">
                                            {sede.days}.<br />
                                            Consultá los horarios por{' '}
                                            <a href="https://wa.me/5491123885491?text=Hola!%20Quiero%20comenzar" target="_blank" rel="noopener noreferrer" className="text-neon-pink">WhatsApp</a>.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </Col>
                        <Col md={6} className={idx % 2 === 1 ? 'order-md-1' : ''}>
                            <iframe
                                title={`Mapa ${sede.name}`}
                                src={`https://maps.google.com/maps?q=${encodeURIComponent(sede.query)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                                width="100%"
                                height="100%"
                                style={{ border: 0, minHeight: '300px' }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </Col>
                    </Row>
                ))}
            </Container>
        </section>
    );
}

export default Location;
