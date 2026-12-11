import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import sportImg from '../../assets/sport.jpg';
import giratorioImg from '../../assets/giratorio.jpg';
import instructoradoImg from '../../assets/mariel-pole.jpg';

const classesData = [
    {
        title: "Pole Giratorio",
        description: "Descubrí la magia del giratorio. Fluidez, inercia y control en una barra giratoria.",
        img: giratorioImg
    },
    {
        title: "Pole Sport",
        description: "Enfocado en la fuerza y acrobacia. Niveles principiantes, intermedios y avanzados.",
        img: sportImg
    },
    {
        title: "Instructorado de Pole Inicial",
        description: "Formate como instructora de pole inicial. Aprendé a enseñar las bases con técnica, seguridad y metodología.",
        img: instructoradoImg
    }
];

const instructoradoForWho = [
    "Tenés al menos 6 meses de práctica en Pole.",
    "Querés construir herramientas reales para guiar a otras personas.",
    "Te interesa el movimiento, la técnica y el acompañamiento consciente."
];

const instructoradoTopics = [
    { title: "Técnica y biomecánica", text: "del movimiento." },
    { title: "Metodología", text: "Cómo planificar y adaptar clases." },
    { title: "Comunicación y acompañamiento", text: "Cómo guiar con claridad y empatía." },
    { title: "Seguimiento y correcciones", text: "Para ver y hacer ver." }
];

function Classes() {
    return (
        <section id="classes" style={{ backgroundColor: '#121212' }}>
            <Container>
                <h2 className="text-center display-4 fw-bold mb-5 text-white">NUESTRAS <span className="text-neon-gradient">CLASES</span></h2>
                <Row className="justify-content-center">
                    {classesData.map((cls, idx) => (
                        <Col md={6} lg={4} className="mb-4" key={idx}>
                            <Card className="h-100 bg-black border-secondary text-white shadow-sm hover-effect">
                                <Card.Img variant="top" src={cls.img} style={{ aspectRatio: '1 / 1', objectFit: 'cover', opacity: 0.8 }} />
                                <Card.Body>
                                    <Card.Title className="fw-bold text-neon-pink">{cls.title}</Card.Title>
                                    <Card.Text className="text-white-50">
                                        {cls.description}
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>

                <div className="mt-5 pt-4">
                    <h3 className="text-center fw-bold text-white mb-5">
                        INSTRUCTORADO DE <span className="text-neon-gradient">POLE INICIAL</span>
                    </h3>
                    <Row className="justify-content-center">
                        <Col md={6} lg={5} className="mb-4">
                            <div className="h-100 p-4 rounded-4" style={{ background: 'linear-gradient(160deg, rgba(138, 43, 226, 0.35), rgba(0, 0, 0, 0.6))', border: '1px solid rgba(255, 0, 204, 0.4)' }}>
                                <h4 className="fw-bold text-white mb-4">¿PARA QUIÉN ES ESTE CURSO?</h4>
                                <ul className="list-unstyled mb-0">
                                    {instructoradoForWho.map((item, i) => (
                                        <li key={i} className="d-flex mb-3 text-white">
                                            <span className="text-neon-pink me-3">✔</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Col>
                        <Col md={6} lg={5} className="mb-4">
                            <div className="h-100 p-4 rounded-4" style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(138, 43, 226, 0.5)' }}>
                                <h4 className="fw-bold text-white mb-4">Vamos a trabajar en cada encuentro:</h4>
                                {instructoradoTopics.map((topic, i) => (
                                    <div key={i} className="mb-3 p-3 rounded-3 bg-black">
                                        <div className="fw-bold text-neon-pink text-uppercase">{topic.title}</div>
                                        <div className="text-white-50">{topic.text}</div>
                                    </div>
                                ))}
                            </div>
                        </Col>
                    </Row>
                </div>
            </Container>
        </section>
    );
}

export default Classes;
