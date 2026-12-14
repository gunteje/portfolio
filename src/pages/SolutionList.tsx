
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ALL_PROJECTS } from '../data';
import { LockIcon } from '../icons';

function SolutionList() {
    const navigate = useNavigate();
    const solutions = ALL_PROJECTS.filter(p => p.category === 'Products');

    return (
        <motion.section
            className="products-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
        >
            <div className="container">
                <div className="page-head">
                    <p className="eyebrow">Products</p>
                    <h2>직접 만든 제품</h2>
                    <p>기획부터 개발·디자인까지 직접 진행한 제품입니다.</p>
                </div>

                <div className="solution-list">
                    {solutions.map(p => (
                        <div
                            key={p.id}
                            className="solution-card"
                            onClick={() => navigate(`/products/${p.id}`)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => { if (e.key === 'Enter') navigate(`/products/${p.id}`); }}
                        >
                            <div className="solution-card-main">
                                <div className="solution-icon">
                                    <LockIcon />
                                </div>
                                <div>
                                    <h3>{p.title}</h3>
                                    <p className="solution-sub">{p.period} · {p.status ?? '자체 제품'}</p>
                                </div>
                            </div>

                            <div className="solution-arrow">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="5" y1="12" x2="19" y2="12"></line>
                                    <polyline points="12 5 19 12 12 19"></polyline>
                                </svg>
                            </div>
                        </div>
                    ))}

                    {solutions.length === 0 && (
                        <p className="archive-empty">아직 등록된 제품이 없습니다.</p>
                    )}
                </div>
            </div>
        </motion.section>
    );
}

export default SolutionList;
