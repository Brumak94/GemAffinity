import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import DateInput from './components/DateInput';
import Results from './components/Results';
import Loader from './components/Loader';
import Catalog from './components/Catalog';
import Modal from './components/Modal';
import Cart from './components/Cart';
import { calculateStones } from './utils/calculate';
import { saveResults, clearResults } from './utils/storage';
import type { UserResults, Stone } from './utils/types';
import Background from './components/Background';
import './styles/global.css';

function App() {
    const [results, setResults] = useState<UserResults | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [view, setView] = useState<'main' | 'catalog'>('main');

    const [cartItems, setCartItems] = useState<Stone[]>([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    const [modalData, setModalData] = useState<{ isOpen: boolean; url: string; name: string }>({
        isOpen: false,
        url: '',
        name: ''
    });

    const [theme, setTheme] = useState<'light' | 'dark'>(() => {
        const saved = localStorage.getItem('theme');
        return (saved as 'light' | 'dark') || 'light';
    });

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    useEffect(() => {
        setResults(null);
    }, []);

    const handleSearch = (date: string) => {
        setIsLoading(true);
        setTimeout(() => {
            const newResults = calculateStones(date);
            setResults(newResults);
            saveResults(newResults);
            setIsLoading(false);
        }, 1500);
    };

    const handleReset = () => {
        clearResults();
        setResults(null);
    };

    const openModal = (url: string, name: string) => {
        setModalData({ isOpen: true, url, name });
    };

    const closeModal = () => {
        setModalData(prev => ({ ...prev, isOpen: false }));
    };

    const addToCart = (stone: Stone) => {
        setCartItems(prev => [...prev, stone]);
        setIsCartOpen(true);
    };

    const removeFromCart = (id: string) => {
        setCartItems(prev => prev.filter(item => item.id !== id));
    };

    const clearCart = () => {
        setCartItems([]);
    };

    return (
        <>
            <Background />
            <div className="app-container" style={{ height: '100vh', display: 'flex', flexDirection: 'column', width: '100vw', overflow: 'hidden' }}>
                <Header
                    isCollapsed={!!results || view === 'catalog'}
                    onLogoClick={() => {
                        setView('main');
                        handleReset();
                    }}
                />

                <div style={{ position: 'fixed', bottom: '2rem', left: '2rem', zIndex: 1000 }}>
                    <button
                        className="theme-toggle-btn"
                        onClick={toggleTheme}
                        title={theme === 'light' ? 'Переключить на темную тему' : 'Переключить на светлую тему'}
                    >
                        {theme === 'light' ? (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--gold-deep)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
                        ) : (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFD700" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
                        )}
                    </button>
                </div>

                <div style={{ position: 'fixed', top: '2rem', right: '2rem', zIndex: 1000 }}>
                    <button
                        className="cart-trigger"
                        onClick={() => setIsCartOpen(true)}
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={theme === 'light' ? 'var(--gold-deep)' : '#FFD700'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                        {cartItems.length > 0 && (
                            <span className="cart-count">{cartItems.length}</span>
                        )}
                    </button>
                </div>

                <nav style={{ padding: '1rem', display: 'flex', justifyContent: 'center', gap: '2rem' }}>
                    <button
                        className={`nav-btn ${view === 'main' ? 'active' : ''}`}
                        onClick={() => setView('main')}
                    >
                        Поиск Камней
                    </button>
                    <button
                        className={`nav-btn ${view === 'catalog' ? 'active' : ''}`}
                        onClick={() => setView('catalog')}
                    >
                        Библиотека
                    </button>
                </nav>

                <main style={{
                    flexGrow: 1,
                    position: 'relative',
                    overflowY: (view === 'catalog' || !!results) ? 'hidden' : 'auto',
                    padding: '0 1rem',
                    display: 'flex',
                    flexDirection: 'column'
                }}>
                    <AnimatePresence mode="wait">
                        {view === 'main' ? (
                            <motion.div
                                key="main-section"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.5 }}
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: results ? 'flex-start' : 'center',
                                    marginTop: results ? '0' : '-8vh',
                                    minHeight: '100%',
                                    paddingBottom: '2rem'
                                }}
                            >
                                {!results && !isLoading && (
                                    <DateInput onSearch={handleSearch} isLoading={isLoading} />
                                )}

                                {isLoading && <Loader />}

                                {results && !isLoading && (
                                    <Results
                                        results={results}
                                        onReset={handleReset}
                                        onImageClick={openModal}
                                        onAddToCart={addToCart}
                                    />
                                )}
                            </motion.div>
                        ) : (
                            <Catalog
                                key="catalog-section"
                                onImageClick={openModal}
                                onAddToCart={addToCart}
                            />
                        )}
                    </AnimatePresence>
                </main>

                <Footer />
            </div>

            <Modal
                isOpen={modalData.isOpen}
                onClose={closeModal}
                imageUrl={modalData.url}
                stoneName={modalData.name}
            />

            <Cart
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                items={cartItems}
                onRemove={removeFromCart}
                onClear={clearCart}
            />

            <style>{`
                .nav-btn {
                    background: transparent;
                    border: none;
                    color: var(--text-soft);
                    font-family: 'Playfair Display', serif;
                    font-size: 1.3rem;
                    cursor: pointer;
                    padding: 0.5rem 1rem;
                    position: relative;
                    transition: all 0.3s ease;
                }
                .nav-btn:hover {
                    color: var(--gold-accent);
                    transform: translateY(-2px);
                }
                .nav-btn.active {
                    background: var(--gold-metallic);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    display: inline-block;
                }
                .nav-btn.active::after {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 20%;
                    width: 60%;
                    height: 1px;
                    background: var(--gold);
                }
                .cart-trigger {
                    background: var(--white);
                    opacity: 0.95;
                    backdrop-filter: blur(5px);
                    border: 1px solid var(--gold);
                    border-radius: 50%;
                    width: 60px;
                    height: 60px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    cursor: pointer;
                    box-shadow: 0 5px 15px rgba(212, 175, 55, 0.2);
                    transition: all 0.3s ease;
                    position: relative;
                }
                .cart-trigger:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 8px 20px rgba(212, 175, 55, 0.3);
                }
                .cart-icon {
                    font-size: 1.5rem;
                }
                .cart-count {
                    position: absolute;
                    top: -5px;
                    right: -5px;
                    background: #e74c3c;
                    color: white;
                    border-radius: 50%;
                    width: 22px;
                    height: 22px;
                    font-size: 0.75rem;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-weight: bold;
                    border: 2px solid var(--white);
                }
                .theme-toggle-btn {
                    background: var(--white);
                    opacity: 0.95;
                    backdrop-filter: blur(5px);
                    border: 1px solid var(--gold);
                    border-radius: 50%;
                    width: 50px;
                    height: 50px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    cursor: pointer;
                    box-shadow: 0 5px 15px rgba(212, 175, 55, 0.2);
                    transition: all 0.3s ease;
                    font-size: 1.2rem;
                }
                .theme-toggle-btn:hover {
                    transform: translateY(-3px) rotate(15deg);
                    box-shadow: 0 8px 20px rgba(212, 175, 55, 0.3);
                    background: var(--gold);
                    color: white;
                }
                @media (max-width: 640px) {
                    .theme-toggle-btn {
                        bottom: 1rem !important;
                        left: 1rem !important;
                        width: 45px;
                        height: 45px;
                    }
                    .cart-trigger {
                        width: 50px;
                        height: 50px;
                        top: 1rem !important;
                        right: 1rem !important;
                    }
                    .cart-icon {
                        font-size: 1.2rem;
                    }
                    nav {
                        gap: 1rem !important;
                    }
                    .nav-btn {
                        font-size: 0.9rem;
                    }
                }
            `}</style>
        </>
    );
}

export default App;
