import React from 'react';
import './App.css';
import { sections, heroOptions, cards, dbData, blogPosts, newsItems } from './data/mockData';
import { Hero } from './components/Hero';
import { Destinations } from './components/Destinations';
import { ModalData } from './components/ModalData';
import { useModal } from './hooks/useModal';
import { Blog } from './components/Blog';
import { News } from './components/News';
import { ContactForm } from './components/ContactForm';
import { AuthModal } from './components/AuthModal';
import { Footer } from './components/Footer';
import { TravelPlanner } from './components/TravelPlanner';
import { useState } from 'react';

function App() {
  const [authOpen, setAuthOpen] = useState(false);
  const {
    showModal,
    setShowModal,
    modalTab,
    setTab,
    viagemSelecionada,
    setViagemSelecionada,
    roteiroSelecionado,
    setRoteiroSelecionado,
    categoriaFiltro,
    setCategoriaFiltro,
  } = useModal('viagens', dbData.viagens);

  const heroBg = `${process.env.PUBLIC_URL}/maldivas.png`;
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="page">
        <nav className="navbar">
          <div className="logo">KI TRAVELS</div>
          <button className="nav-toggle" onClick={() => setMenuOpen((v) => !v)} aria-label="Abrir menu">
            ☰
          </button>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} onClick={() => setMenuOpen(false)}>
                {s.label}
              </a>
            ))}
            <button className="nav-auth" onClick={() => { setAuthOpen(true); setMenuOpen(false); }}>
              Entrar
            </button>
          </div>
        </nav>

      <Hero
        heroOptions={heroOptions}
        onOpenModal={(tab) => {
          setTab(tab);
          setShowModal(true);
        }}
        background={heroBg}
      />

      <Destinations cards={cards} />

      <Blog posts={blogPosts} />

      <div className="section-divider" />

      <News items={newsItems} />

      <div className="section-divider" />

      <TravelPlanner />

      <ContactForm />

      <Footer />

      <ModalData
        dbData={dbData}
        modalTab={modalTab}
        setTab={setTab}
        showModal={showModal}
        setShowModal={setShowModal}
        viagemSelecionada={viagemSelecionada}
        setViagemSelecionada={setViagemSelecionada}
        roteiroSelecionado={roteiroSelecionado}
        setRoteiroSelecionado={setRoteiroSelecionado}
        categoriaFiltro={categoriaFiltro}
        setCategoriaFiltro={setCategoriaFiltro}
      />

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}

export default App;
