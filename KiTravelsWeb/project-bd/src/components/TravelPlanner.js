import React, { useEffect, useState } from 'react';
import { FiCheck, FiGlobe, FiMapPin, FiPlus, FiRefreshCw, FiTrash2, FiZap, FiX, FiStar } from 'react-icons/fi';

const apiBase = process.env.REACT_APP_API_URL || 'http://localhost:5027';

const countries = [
  { code: 'BR', name: 'Brasil' },
  { code: 'US', name: 'Estados Unidos' },
  { code: 'FR', name: 'Franca' },
  { code: 'ES', name: 'Espanha' },
  { code: 'PT', name: 'Portugal' },
  { code: 'AR', name: 'Argentina' },
  { code: 'JP', name: 'Japao' },
  { code: 'IT', name: 'Italia' },
  { code: 'GB', name: 'Reino Unido' },
  { code: 'DE', name: 'Alemanha' },
  { code: 'CA', name: 'Canada' },
  { code: 'MX', name: 'Mexico' },
  { code: 'AU', name: 'Australia' },
  { code: 'NZ', name: 'Nova Zelandia' },
  { code: 'ZA', name: 'Africa do Sul' },
  { code: 'AE', name: 'Emirados Arabes' },
  { code: 'EG', name: 'Egito' },
  { code: 'TR', name: 'Turquia' },
  { code: 'TH', name: 'Tailandia' },
  { code: 'IN', name: 'India' },
];

const flag = (code) => {
  if (!code) return '';
  const base = 127397;
  return code
    .toUpperCase()
    .split('')
    .map((c) => String.fromCodePoint(base + c.charCodeAt(0)))
    .join('');
};

export function TravelPlanner() {
  const [spots, setSpots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [country, setCountry] = useState(countries[0]);
  const [customCountry, setCustomCountry] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState([]);
  const [aiError, setAiError] = useState('');
  const [aiModelUsed, setAiModelUsed] = useState('');
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const [formFeedback, setFormFeedback] = useState('');
  const [formSpot, setFormSpot] = useState({
    countryCode: countries[0].code,
    countryName: countries[0].name,
    city: '',
    placeName: '',
    description: '',
    coverImage: '',
    rating: 0,
    status: 'em_analise',
  });
  const [editingId, setEditingId] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [formModalOpen, setFormModalOpen] = useState(false);

  useEffect(() => {
    fetchSpots();
  }, []);

  const fetchSpots = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${apiBase}/api/TravelSpots`);
      if (!res.ok) throw new Error('Nao foi possivel carregar os pontos.');
      const data = await res.json();
      setSpots(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const openModal = () => {
    setModalOpen(true);
    setAiSuggestions([]);
    setAiError('');
    setFeedback('');
    setFormFeedback('');
  };

  const openFormModal = () => {
    setEditingId(null);
    setFormSpot({
      countryCode: countries[0].code,
      countryName: countries[0].name,
      city: '',
      placeName: '',
      description: '',
      coverImage: '',
      rating: 0,
      status: 'em_analise',
    });
    setFormFeedback('');
    setError('');
    setFormModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  const generateAi = async () => {
    setAiLoading(true);
    setAiError('');
    setAiSuggestions([]);
    setAiModelUsed('');
    try {
      const nomePais = customCountry.trim() || country.name;
      const res = await fetch(`${apiBase}/api/Ai/roteiro?pais=${encodeURIComponent(nomePais)}`);
      const raw = await res.text();
      if (!res.ok) throw new Error(raw || 'Erro ao gerar roteiro com IA.');
      let parsed = [];
      let modelUsed = '';
      try {
        const obj = JSON.parse(raw);
        if (Array.isArray(obj)) {
          parsed = obj;
        } else if (obj && obj.data) {
          parsed = obj.data;
          modelUsed = obj.modelUsed || '';
        }
      } catch {
        throw new Error('Resposta da IA fora do formato esperado.');
      }
      setAiSuggestions(parsed || []);
      if (modelUsed) setAiModelUsed(modelUsed);
      if (!parsed || parsed.length === 0) setAiError('Nenhuma sugestao retornada. Tente novamente.');
    } catch (err) {
      setAiError(err.message);
    } finally {
      setAiLoading(false);
    }
  };

  const saveSuggestion = async (sug) => {
      setSavingId(sug.cidade);
      setFeedback('');
      setFormFeedback('');
      setError('');
      const nomePais = customCountry.trim() || country.name;

    const body = {
      countryCode: country.code,
      countryName: nomePais,
      city: sug.cidade || '',
      placeName: sug.ponto_turistico || '',
      description: sug.descricao || '',
      coverImage: '', // sem imagem
      preco_medio: sug.preco_medio || '',
    };

    try {
      const res = await fetch(`${apiBase}/api/TravelSpots`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const txt = await res.text();
        throw new Error(txt || 'Erro ao salvar ponto.');
      }
      await fetchSpots();
      setFeedback('Ponto salvo a partir da sugestao da IA.');
    } catch (err) {
      setError(err.message);
      } finally {
        setSavingId(null);
      }
    };

    const deleteSpot = async (id) => {
      try {
        const res = await fetch(`${apiBase}/api/TravelSpots/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Nao foi possivel excluir.');
        setSpots((prev) => prev.filter((s) => s.id !== id));
      } catch (err) {
        setError(err.message);
      }
    };

  const startEdit = (spot) => {
    setEditingId(spot.id);
    setFormSpot({
      countryCode: spot.countryCode || countries[0].code,
      countryName: spot.countryName || countries[0].name,
      city: spot.city || '',
      placeName: spot.placeName || '',
      description: spot.description || '',
      coverImage: spot.coverImage || '',
      rating: spot.rating || 0,
      status: spot.status || 'em_analise',
    });
    setEditModalOpen(true);
  };

    const resetForm = () => {
      setEditingId(null);
      setEditModalOpen(false);
      setFormModalOpen(false);
      setFormFeedback('');
      setFormSpot({
        countryCode: countries[0].code,
        countryName: countries[0].name,
        city: '',
        placeName: '',
      description: '',
      coverImage: '',
      rating: 0,
      status: 'em_analise',
    });
  };

  const handleFormChange = (field, value) => {
    setFormSpot((prev) => ({ ...prev, [field]: value }));
  };

    const handleFile = (file) => {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        handleFormChange('coverImage', e.target?.result || '');
      };
      reader.readAsDataURL(file);
    };

      const submitFormSpot = async () => {
        setError('');
        setFeedback('');
        setFormFeedback('');
        try {
        const payload = {
          countryCode: formSpot.countryCode,
          countryName: formSpot.countryName,
          city: formSpot.city,
          placeName: formSpot.placeName,
          description: formSpot.description,
          coverImage: formSpot.coverImage,
          rating: formSpot.rating,
        };

        let url = `${apiBase}/api/TravelSpots`;
        let method = 'POST';
      if (editingId) {
        url = `${url}/${editingId}`;
        method = 'PUT';
        payload.status = formSpot.status || 'em_analise';
      }

        const res = await fetch(url, {
          method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          const txt = await res.text();
          throw new Error(txt || 'Erro ao salvar sugestao.');
        }
        await fetchSpots();
        setFormFeedback(editingId ? 'Sugestao atualizada.' : 'Sugestao salva.');
        resetForm();
      } catch (err) {
        setError(err.message);
      }
    };

  const Description = ({ text }) => {
    if (!text) return <p className="spot-desc">Sem descricao.</p>;
    // Mostrar trechos maiores e legíveis
      return <p className="spot-desc long">{text}</p>;
    };

  return (
    <section className="section planner" id="gerador-ia">
      <div className="planner-head">
        <div>
          <p className="pill accent">Novo • IA (Gemini)</p>
          <h2>Monte um roteiro com IA</h2>
          <h2>ou deixe sua Sugestão</h2>
          <p className="planner-sub">Escolha o pais (ou escreva o seu), gere 3 cidades e salve direto no banco.</p>
          <div className="planner-actions">
            <button className="button primary" onClick={openModal}>
              <FiPlus /> Criar via IA
            </button>
            <button className="button ghost" onClick={fetchSpots}>
              <FiRefreshCw /> Atualizar lista
            </button>
            <button className="button primary" onClick={openFormModal}>
              <FiPlus /> Nova sugestao
            </button>
          </div>
          {error && <div className="feedback error">{error}</div>}
          {feedback && <div className="feedback success">{feedback}</div>}
        </div>
      </div>

        <div className="section-head" id="sugestoes">
          <p className="eyebrow">Sugestões</p>
          <h3>Pontos salvos e experiencias</h3>
          <p className="muted">Edite ou remova suas sugestões ja cadastradas.</p>
        </div>

        <div className="spot-grid mini">
            {loading ? (
              <div className="card ghost-card">Carregando pontos...</div>
          ) : spots.length === 0 ? (
            <div className="card ghost-card ghost-actions">
              <p className="muted">Nenhum ponto cadastrado.</p>
            </div>
          ) : (
            spots.map((spot) => (
              <div className="card suggestion-card" key={spot.id}>
                <div className="suggest-thumb">
                  {spot.coverImage ? (
                    <img src={spot.coverImage} alt={spot.placeName || 'Imagem'} />
                  ) : (
                    <div className="suggest-thumb-fallback">
                      <span className="pill ghost">{flag(spot.countryCode)} {spot.countryName}</span>
                      <small>{spot.city}</small>
                    </div>
                  )}
                </div>

                <div className="suggest-body">
                  <h3 className="suggest-title">{spot.placeName}</h3>
                  <p className="suggest-price muted">{spot.city}, {spot.countryName}</p>
                  <div className="pill ghost stars">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <FiStar key={n} className={n <= (spot.rating || 0) ? 'star filled' : 'star'} />
                    ))}
                  </div>
                  <p className="suggest-desc">{spot.description || 'Sem descricao.'}</p>
                  <div className="spot-actions">
                    <button className="button ghost" onClick={() => startEdit(spot)}>
                      Editar
                    </button>
                    <button className="button danger" onClick={() => deleteSpot(spot.id)}>
                      <FiTrash2 /> Excluir
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="divider-gradient" />

        {formModalOpen && (
          <div className="modal-backdrop" onClick={resetForm}>
            <div className="modal planner-modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <div>
                  <p className="eyebrow modal-eyebrow">Nova sugestao</p>
                  <h3 className="modal-title">Cadastre manualmente</h3>
                </div>
                <button className="close" onClick={resetForm}>
                  <FiX />
                </button>
              </div>

              <div className="card-list surface">
                <label>
                  Pais
                  <select
                    value={formSpot.countryCode}
                    onChange={(e) => {
                      const code = e.target.value;
                      const found = countries.find((c) => c.code === code);
                      handleFormChange('countryCode', code);
                      handleFormChange('countryName', found?.name || formSpot.countryName);
                    }}
                  >
                    {countries.map((c) => (
                      <option key={c.code} value={c.code}>
                        {flag(c.code)} {c.name} ({c.code})
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Cidade
                  <input
                    value={formSpot.city}
                    onChange={(e) => handleFormChange('city', e.target.value)}
                    placeholder="Ex.: Paris"
                  />
                </label>

                <label>
                  Roteiro / Ponto principal
                  <input
                    value={formSpot.placeName}
                    onChange={(e) => handleFormChange('placeName', e.target.value)}
                    placeholder="Ex.: Louvre, Centro historico..."
                  />
                </label>

                <label>
                  Descricao
                  <textarea
                    value={formSpot.description}
                    onChange={(e) => handleFormChange('description', e.target.value)}
                    rows={3}
                    placeholder="Conte o que voce fez e recomendacoes."
                  />
                </label>

                <label>
                  Imagem (URL ou upload)
                  <input
                    value={formSpot.coverImage}
                    onChange={(e) => handleFormChange('coverImage', e.target.value)}
                    placeholder="https://..."
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFile(e.target.files?.[0])}
                  />
                </label>

                <div className="rating-row">
                  <span>Quantas estrelas?</span>
                  <div className="stars-row">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        className={`star-button ${formSpot.rating >= n ? 'active' : ''}`}
                        onClick={() => handleFormChange('rating', n)}
                      >
                        <FiStar />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="actions-row">
                  <button className="button ghost" onClick={resetForm}>
                    Cancelar
                  </button>
                  <button className="button primary" onClick={submitFormSpot}>
                    Salvar sugestao
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {modalOpen && (
          <div className="modal-backdrop" onClick={closeModal}>
            <div className="modal planner-modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <div>
                <p className="eyebrow modal-eyebrow">Sugestoes com IA</p>
                <h3 className="modal-title">Roteiro por pais</h3>
              </div>
              <button className="close" onClick={closeModal}>
                <FiX />
              </button>
            </div>

            <div className="card-list surface">
              <label>
                Selecione o pais
                <select value={country.code} onChange={(e) => setCountry(countries.find((c) => c.code === e.target.value) || countries[0])}>
                  {countries.map((c) => (
                    <option key={c.code} value={c.code}>
                      {flag(c.code)} {c.name} ({c.code})
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Pais customizado (opcional)
                <input
                  placeholder="Ex.: Japan, Canada, Greece..."
                  value={customCountry}
                  onChange={(e) => setCustomCountry(e.target.value)}
                />
              </label>
            </div>

            <div className="card-list surface">
              <div className="planner-actions" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p className="muted">Gerar 3 cidades com descricoes completas</p>
                  <small className="muted">Sem imagens; usa bandeira do pais</small>
                </div>
                <button className="button primary" onClick={generateAi} disabled={aiLoading}>
                  <FiZap /> {aiLoading ? 'Gerando...' : 'Gerar roteiro IA'}
                </button>
              </div>
              {aiModelUsed && <p className="muted">Modelo usado: {aiModelUsed}</p>}
              {aiError && <div className="feedback error">{aiError}</div>}
              {aiSuggestions.length === 0 && !aiError && !aiLoading && <p className="muted">Nenhuma sugestao ainda.</p>}

              {aiSuggestions.length > 0 && (
                <div className="ai-list mini">
                  {aiSuggestions.map((sug) => (
                    <div className="ai-item mini" key={`${sug.cidade}-${sug.ponto_turistico}`}>
                      <div className="ai-body">
                        <div className="spot-meta">
                          <span className="pill ghost">
                            {flag(country.code)} {customCountry.trim() || country.name}
                          </span>
                          <span className="pill ghost">
                            <FiMapPin /> {sug.cidade}
                          </span>
                          <span className="pill ghost">{sug.preco_medio || sug.preco_estimado_hotel}</span>
                        </div>
                        <h3>{sug.ponto_turistico}</h3>
                        <Description text={sug.descricao} />
                        <button className="button primary" onClick={() => saveSuggestion(sug)} disabled={savingId === sug.cidade}>
                          <FiCheck /> {savingId === sug.cidade ? 'Salvando...' : 'Salvar no banco'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            </div>
          </div>
        )}

        {editModalOpen && (
          <div className="modal-backdrop" onClick={resetForm}>
            <div className="modal planner-modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <div>
                  <p className="eyebrow modal-eyebrow">Editar sugestao</p>
                  <h3 className="modal-title">Atualize sua viagem</h3>
                </div>
                <button className="close" onClick={resetForm}>
                  <FiX />
                </button>
              </div>

              <div className="card-list surface">
                <label>
                  Pais
                  <select
                    value={formSpot.countryCode}
                    onChange={(e) => {
                      const code = e.target.value;
                      const found = countries.find((c) => c.code === code);
                      handleFormChange('countryCode', code);
                      handleFormChange('countryName', found?.name || formSpot.countryName);
                    }}
                  >
                    {countries.map((c) => (
                      <option key={c.code} value={c.code}>
                        {flag(c.code)} {c.name} ({c.code})
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Cidade
                  <input
                    value={formSpot.city}
                    onChange={(e) => handleFormChange('city', e.target.value)}
                    placeholder="Ex.: Paris"
                  />
                </label>

                <label>
                  Roteiro / Ponto principal
                  <input
                    value={formSpot.placeName}
                    onChange={(e) => handleFormChange('placeName', e.target.value)}
                    placeholder="Ex.: Louvre, Centro historico..."
                  />
                </label>

                <label>
                  Descricao
                  <textarea
                    value={formSpot.description}
                    onChange={(e) => handleFormChange('description', e.target.value)}
                    rows={3}
                    placeholder="Conte o que voce fez e recomendacoes."
                  />
                </label>

                <label>
                  Imagem (URL ou upload)
                  <input
                    value={formSpot.coverImage}
                    onChange={(e) => handleFormChange('coverImage', e.target.value)}
                    placeholder="https://..."
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFile(e.target.files?.[0])}
                  />
                </label>

                <div className="rating-row">
                  <span>Quantas estrelas?</span>
                  <div className="stars-row">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        className={`star-button ${formSpot.rating >= n ? 'active' : ''}`}
                        onClick={() => handleFormChange('rating', n)}
                      >
                        <FiStar />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="actions-row">
                  <button className="button ghost" onClick={resetForm}>
                    Cancelar
                  </button>
                  <button className="button primary" onClick={submitFormSpot}>
                    Atualizar
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
    </section>
  );
}
