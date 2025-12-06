import React from 'react';

export function News({ items }) {
  return (
    <section id="novidades" className="section news">
      <div className="section-head">
        <p className="eyebrow">Novidades</p>
        <h2>Atualizacoes do projeto</h2>
        <p>Fique por dentro do que mudou no KiTravels.</p>
      </div>
      <div className="news-list">
        {items.map((item) => (
          <div key={item.title} className="card news-card">
            <span className="pill">{item.tag}</span>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
