import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import podioImg from '../../assets/mariel-podio.jpg';
import { FaInstagram, FaTrophy } from 'react-icons/fa';

const neonFrame = {
    padding: '3px',
    background: 'linear-gradient(45deg, rgba(255, 0, 204, 0.8), rgba(138, 43, 226, 0.8))',
    boxShadow: '0 0 20px rgba(255, 0, 204, 0.6), 0 0 40px rgba(138, 43, 226, 0.4)'
};

function Instructors() {
    return (
        <section id="instructors" className="bg-black text-white">
            <Container>
                <h2 className="text-center display-4 fw-bold mb-5"> SOMOS <span className="text-neon-gradient">POLARITY</span></h2>
                <Row className="justify-content-center align-items-center">
                    <Col md={5} className="text-center mb-4 mb-md-0">
                        <div className="mx-auto rounded-4 shadow-lg" style={{ ...neonFrame, maxWidth: '300px', aspectRatio: '9/16' }}>
                            <video
                                src="https://res.cloudinary.com/du1qwcdcu/video/upload/v1767383523/directora_olmoey.mov"
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-100 h-100 rounded-4"
                                style={{ objectFit: 'cover', display: 'block' }}
                            />
                        </div>
                    </Col>
                    <Col md={7} className="text-center text-md-start">
                        <h3 className="display-6 fw-bold text-neon-pink mb-2">Mariel Medina</h3>
                        <h4 className="h5 text-white-50 mb-4">Directora e Instructora de Pole Sport y Pole Giratorio</h4>
                        <p className="lead">
                            Apasionada del pole en constante perfeccionamiento atlético y artístico. Ha tomado clases con Romix Bande, Daniela Adaro, Debi Paskvan, Ileana Di Giorgio entre otros.
                        </p>
                        <p className="text-white-50">
                            Es la única profesora de Polarity: todas las clases y el instructorado son dictados por ella.
                        </p>
                        <div className="mt-3">
                            <a
                                href="https://www.instagram.com/marielmedok/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-white-50 text-decoration-none hover-effect d-inline-flex align-items-center"
                                style={{ transition: 'color 0.3s ease' }}
                                onMouseEnter={(e) => e.currentTarget.classList.replace('text-white-50', 'text-neon-pink')}
                                onMouseLeave={(e) => e.currentTarget.classList.replace('text-neon-pink', 'text-white-50')}
                            >
                                <FaInstagram size={28} className="me-2" /> @marielmedok
                            </a>
                        </div>
                    </Col>
                </Row>

                {/* Logro */}
                <Row className="justify-content-center align-items-center mt-5 pt-4">
                    <Col md={5} className="text-center mb-4 mb-md-0 order-md-2">
                        <div className="mx-auto rounded-4 shadow-lg" style={{ ...neonFrame, maxWidth: '300px' }}>
                            <img
                                src={podioImg}
                                alt="Mariel Medina en el podio de Pole & Shine 2026, 1er puesto Pole Art Master 40"
                                className="w-100 rounded-4"
                                style={{ display: 'block', objectFit: 'cover' }}
                            />
                        </div>
                    </Col>
                    <Col md={7} className="text-center text-md-start order-md-1">
                        <h3 className="display-6 fw-bold text-neon-pink mb-3">
                            <FaTrophy className="me-2" />
                            1er puesto en Pole & Shine 2026
                        </h3>
                        <p className="lead text-white">
                            Mariel compitió en <strong>Pole & Shine 2026</strong> y se consagró campeona en la categoría <strong>Pole Art Master 40</strong>.
                        </p>
                        <p className="text-white-50">
                            Experiencia real de competencia y escenario, puesta al servicio de cada alumna que entrena en Polarity.
                        </p>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}

export default Instructors;
