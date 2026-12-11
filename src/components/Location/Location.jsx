import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { FaMapMarkerAlt, FaCalendarAlt, FaWhatsapp, FaDirections } from 'react-icons/fa';

const sedes = [
    {
        name: 'Sede Núñez',
        street: 'Av. Cabildo 3461',
        area: 'Núñez, CABA',
        days: 'Miércoles y viernes',
        query: 'Av Cabildo 3461, Nuñez, CABA, Argentina',
        isNew: true
    },
    {
        name: 'Sede San Justo',
        street: 'Arieta 3461',
        area: 'San Justo, La Matanza',
        days: 'Lunes, martes y jueves',
        query: 'Arieta 3461, San Justo, La Matanza, Buenos Aires, Argentina'
    }
];

function Location() {
    return (
        <section id="location" className="bg-black text-white">
            <Container>
                <h2 className="text-center display-4 fw-bold mb-5">
                    <span className="text-neon-gradient">VISITANOS</span>
                </h2>
                <Row className="justify-content-center g-4">
                    {sedes.map((sede) => (
                        <Col lg={6} key={sede.name}>
                            <div
                                className="h-100 d-flex flex-column rounded-4 overflow-hidden bg-dark"
                                style={{
                                    border: '2px solid rgba(255, 0, 204, 0.8)',
                                    boxShadow: '0 0 25px rgba(255, 0, 204, 0.45), 0 0 50px rgba(138, 43, 226, 0.3)'
                                }}
                            >
                                <div className="p-4">
                                    <h3 className="fw-bold text-neon-pink mb-3 d-flex align-items-center flex-wrap gap-2">
                                        {sede.name}
                                        {sede.isNew && (
                                            <span
                                                className="badge rounded-pill text-white fs-6"
                                                style={{ background: 'linear-gradient(45deg, #ff00cc, #8a2be2)', boxShadow: '0 0 10px rgba(255, 0, 204, 0.6)', letterSpacing: '1px' }}
                                            >
                                                ✨ NUEVA
                                            </span>
                                        )}
                                    </h3>
                                    <p className="mb-2 d-flex align-items-start">
                                        <FaMapMarkerAlt className="fs-5 me-3 mt-1 text-secondary flex-shrink-0" />
                                        <span>{sede.street}<br /><span className="text-white-50">{sede.area}</span></span>
                                    </p>
                                    <p className="mb-3 d-flex align-items-center">
                                        <FaCalendarAlt className="fs-5 me-3 text-secondary flex-shrink-0" />
                                        <span>{sede.days}</span>
                                    </p>
                                    <div className="d-flex flex-wrap gap-2">
                                        <a
                                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(sede.query)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-sm rounded-pill px-3 text-white border-secondary d-inline-flex align-items-center"
                                        >
                                            <FaDirections className="me-2" /> Cómo llegar
                                        </a>
                                        <a
                                            href="https://wa.me/5491123885491?text=Hola!%20Quiero%20comenzar"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn btn-sm rounded-pill px-3 text-white border-secondary d-inline-flex align-items-center"
                                        >
                                            <FaWhatsapp className="me-2" /> Consultar horarios
                                        </a>
                                    </div>
                                </div>
                                <iframe
                                    title={`Mapa ${sede.name}`}
                                    src={`https://maps.google.com/maps?q=${encodeURIComponent(sede.query)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                                    width="100%"
                                    style={{ border: 0, flexGrow: 1, minHeight: '340px' }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                ></iframe>
                            </div>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
}

export default Location;
