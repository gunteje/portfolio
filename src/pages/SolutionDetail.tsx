
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ALL_PROJECTS } from '../data';

function SolutionDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const project = ALL_PROJECTS.find(p => p.id.toString() === id);

    if (!project) {
        return (
            <div className="container detail-page">
                <h2>제품을 찾을 수 없습니다</h2>
                <p style={{ color: 'var(--muted)', marginTop: '0.75rem', marginBottom: '1.5rem' }}>
                    주소가 바뀌었거나 삭제된 페이지입니다.
                </p>
                <button className="btn btn--primary" onClick={() => navigate('/products')}>제품 목록으로</button>
            </div>
        );
    }

    return (
        <motion.section
            className="detail-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
        >
            <div className="container">
                <div className="detail-head">
                    <p className="eyebrow">Product</p>
                    <h1>{project.title}</h1>
                    <p className="detail-meta">
                        {project.period}
                        {project.status && ` · ${project.status}`}
                        {` · ${project.role}`}
                    </p>
                </div>

                {project.images && project.images.length > 0 ? (
                    <figure className="detail-figure">
                        <img src={project.images[0]} alt={`${project.title} 화면`} />
                    </figure>
                ) : project.imageUrl ? (
                    <figure className="detail-figure">
                        <img src={project.imageUrl} alt={`${project.title} 화면`} />
                    </figure>
                ) : null}

                {project.images && project.images.length > 1 && (
                    <div className="detail-grid">
                        {project.images.slice(1).map((img, idx) => (
                            <figure className="detail-figure" key={idx}>
                                <img src={img} alt={`${project.title} 화면 ${idx + 2}`} />
                            </figure>
                        ))}
                    </div>
                )}

                <div className="detail-section">
                    <h3>소개</h3>
                    <p>{project.description}</p>
                    {project.features && (
                        <ul className="detail-features">
                            {project.features.map((f, idx) => <li key={idx}>{f}</li>)}
                        </ul>
                    )}
                </div>

                <div className="detail-section">
                    <h3>기술 스택</h3>
                    <div className="work-tags" style={{ marginTop: 0 }}>
                        {project.tech.map((t, i) => (
                            <span className="tag" key={i}>{t}</span>
                        ))}
                    </div>
                </div>
            </div>
        </motion.section>
    );
}

export default SolutionDetail;
