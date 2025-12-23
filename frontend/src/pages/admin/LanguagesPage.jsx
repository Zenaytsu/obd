import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../../components/layout/Layout';
import { Card, Button, Badge, Spinner, Input, Modal } from '../../components/ui';
import { Container, Row, Col } from 'react-bootstrap';
import { FaLanguage, FaPlus, FaEdit, FaTrash, FaSearch, FaGlobe } from 'react-icons/fa';

const LanguagesPage = () => {
  const [loading, setLoading] = useState(true);
  const [languages, setLanguages] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('add');

  useEffect(() => {
    setTimeout(() => {
      const mockLanguages = [
        { id: 1, name: 'Русский', code: 'ru', flag: '🇷🇺', songs: 4500 },
        { id: 2, name: 'Английский', code: 'en', flag: '🇬🇧', songs: 12000 },
        { id: 3, name: 'Испанский', code: 'es', flag: '🇪🇸', songs: 3200 },
        { id: 4, name: 'Французский', code: 'fr', flag: '🇫🇷', songs: 1800 },
        { id: 5, name: 'Немецкий', code: 'de', flag: '🇩🇪', songs: 1500 },
        { id: 6, name: 'Итальянский', code: 'it', flag: '🇮🇹', songs: 1200 },
        { id: 7, name: 'Корейский', code: 'ko', flag: '🇰🇷', songs: 900 },
        { id: 8, name: 'Японский', code: 'ja', flag: '🇯🇵', songs: 800 },
        { id: 9, name: 'Китайский', code: 'zh', flag: '🇨🇳', songs: 700 },
        { id: 10, name: 'Арабский', code: 'ar', flag: '🇸🇦', songs: 500 },
      ];
      setLanguages(mockLanguages);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredLanguages = languages.filter(language =>
    language.name.toLowerCase().includes(search.toLowerCase()) ||
    language.code.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddLanguage = () => {
    setModalType('add');
    setSelectedLanguage(null);
    setShowModal(true);
  };

  const handleEditLanguage = (language) => {
    setModalType('edit');
    setSelectedLanguage(language);
    setShowModal(true);
  };

  const handleDeleteLanguage = (language) => {
    if (window.confirm(`Удалить язык "${language.name}"?`)) {
      setLanguages(prev => prev.filter(l => l.id !== language.id));
    }
  };

  const getPercentage = (songs) => {
    const totalSongs = languages.reduce((total, l) => total + l.songs, 0);
    return ((songs / totalSongs) * 100).toFixed(1);
  };

  if (loading) {
    return (
      <AdminLayout>
        <Container className="py-5">
          <Spinner center message="Загрузка языков..." />
        </Container>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <Container fluid className="py-3">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h1 className="h3 fw-bold">
              <FaLanguage className="me-2" />
              Управление языками
            </h1>
            <p className="text-muted mb-0">
              Всего: {languages.length} языков | Всего песен: {languages.reduce((total, l) => total + l.songs, 0).toLocaleString()}
            </p>
          </div>
          <Button variant="primary" onClick={handleAddLanguage}>
            <FaPlus className="me-2" />
            Добавить язык
          </Button>
        </div>

        {/* Stats */}
        <Row className="mb-4">
          <Col xl={3} lg={6} className="mb-3">
            <Card>
              <div className="card-body text-center">
                <FaLanguage className="display-6 text-primary mb-2" />
                <h3 className="fw-bold">{languages.length}</h3>
                <small className="text-muted">Всего языков</small>
              </div>
            </Card>
          </Col>
          <Col xl={3} lg={6} className="mb-3">
            <Card>
              <div className="card-body text-center">
                <FaGlobe className="display-6 text-success mb-2" />
                <h3 className="fw-bold">
                  {languages.reduce((total, l) => total + l.songs, 0).toLocaleString()}
                </h3>
                <small className="text-muted">Всего песен</small>
              </div>
            </Card>
          </Col>
          <Col xl={3} lg={6} className="mb-3">
            <Card>
              <div className="card-body text-center">
                <FaLanguage className="display-6 text-warning mb-2" />
                <h3 className="fw-bold">
                  {languages.reduce((max, l) => l.songs > max.songs ? l : max, languages[0])?.name || '-'}
                </h3>
                <small className="text-muted">Самый популярный язык</small>
              </div>
            </Card>
          </Col>
          <Col xl={3} lg={6} className="mb-3">
            <Card>
              <div className="card-body text-center">
                <FaGlobe className="display-6 text-info mb-2" />
                <h3 className="fw-bold">
                  {Math.round(languages.reduce((total, l) => total + l.songs, 0) / languages.length)}
                </h3>
                <small className="text-muted">Среднее количество песен</small>
              </div>
            </Card>
          </Col>
        </Row>

        {/* Search */}
        <Card className="mb-4">
          <div className="card-body">
            <Row>
              <Col md={8}>
                <Input
                  placeholder="Поиск по названию или коду"
                  value={search}
                  onChange={setSearch}
                  icon={FaSearch}
                />
              </Col>
              <Col md={4}>
                <Button variant="outline-secondary" fullWidth>
                  Сортировать по популярности
                </Button>
              </Col>
            </Row>
          </div>
        </Card>

        {/* Languages Table */}
        <Card>
          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Язык</th>
                    <th>Код</th>
                    <th>Песен</th>
                    <th>Процент</th>
                    <th>Действия</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLanguages.map((language) => (
                    <tr key={language.id}>
                      <td>
                        <span className="text-muted">#{language.id}</span>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          <span className="fs-4 me-3">{language.flag}</span>
                          <div>
                            <div className="fw-bold">{language.name}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <Badge variant="secondary">{language.code}</Badge>
                      </td>
                      <td>
                        <div className="fw-bold">{language.songs.toLocaleString()}</div>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          <div className="progress flex-grow-1 me-2" style={{ height: '6px' }}>
                            <div 
                              className="progress-bar" 
                              style={{ width: `${getPercentage(language.songs)}%` }}
                            ></div>
                          </div>
                          <span>{getPercentage(language.songs)}%</span>
                        </div>
                      </td>
                      <td>
                        <div className="d-flex gap-2">
                          <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={() => handleEditLanguage(language)}
                          >
                            <FaEdit />
                          </Button>
                          <Button
                            variant="outline-danger"
                            size="sm"
                            onClick={() => handleDeleteLanguage(language)}
                          >
                            <FaTrash />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredLanguages.length === 0 && (
              <div className="text-center py-5">
                <FaLanguage size={48} className="text-muted mb-3" />
                <h5>Языки не найдены</h5>
                <p className="text-muted">
                  Попробуйте изменить параметры поиска
                </p>
              </div>
            )}
          </div>
        </Card>

        {/* Add/Edit Language Modal */}
        <Modal
          show={showModal}
          onHide={() => setShowModal(false)}
          title={modalType === 'add' ? 'Добавить язык' : 'Редактировать язык'}
          confirmButton={{
            text: modalType === 'add' ? 'Добавить' : 'Сохранить',
            onClick: () => setShowModal(false)
          }}
          cancelButton={{
            text: 'Отмена'
          }}
        >
          <div className="mb-3">
            <label className="form-label">Название языка</label>
            <input 
              type="text" 
              className="form-control" 
              defaultValue={selectedLanguage?.name || ''}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Код языка (ISO 639-1)</label>
            <input 
              type="text" 
              className="form-control" 
              defaultValue={selectedLanguage?.code || ''}
              maxLength={2}
              placeholder="ru, en, es и т.д."
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Эмодзи флага (необязательно)</label>
            <input 
              type="text" 
              className="form-control" 
              defaultValue={selectedLanguage?.flag || ''}
              placeholder="🇷🇺, 🇺🇸, 🇪🇸"
            />
            <small className="text-muted">
              Используется для визуального отображения языка
            </small>
          </div>
        </Modal>
      </Container>
    </AdminLayout>
  );
};

export default LanguagesPage;