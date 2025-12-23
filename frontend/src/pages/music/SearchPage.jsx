import React, { useState, useEffect, useCallback } from 'react';
import { Container, Row, Col, Tab, Nav, Form } from 'react-bootstrap';
import { Card, Button, Spinner, Input, Badge, Alert } from '../components';
import { 
  FaSearch, 
  FaFilter, 
  FaMusic, 
  FaUser, 
  FaHeadphones,
  FaCalendar,
  FaSort,
  FaTimes,
  FaPlay,
  FaHeart,
  FaRegHeart
} from 'react-icons/fa';
import { useSearchParams, useNavigate } from 'react-router-dom';
import debounce from 'lodash/debounce';

export const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [searchResults, setSearchResults] = useState({
    songs: [],
    artists: [],
    albums: [],
    playlists: [],
    genres: []
  });
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [activeTab, setActiveTab] = useState('all');
  const [filters, setFilters] = useState({
    type: 'all',
    genre: '',
    year: '',
    duration: '',
    sortBy: 'relevance'
  });
  const [suggestions, setSuggestions] = useState([]);
  const navigate = useNavigate();

  // Дебаунс для поисковых предложений
  const debouncedSearch = useCallback(
    debounce(async (query) => {
      if (query.length < 2) {
        setSuggestions([]);
        return;
      }

      try {
        // TODO: Заменить на реальный API вызов для предложений
        // const response = await api.get(`/search/suggestions?q=${query}`);
        // setSuggestions(response.data);
      } catch (error) {
        console.error('Error fetching suggestions:', error);
      }
    }, 300),
    []
  );

  useEffect(() => {
    debouncedSearch(searchQuery);
    return () => debouncedSearch.cancel();
  }, [searchQuery, debouncedSearch]);

  useEffect(() => {
    // Выполнение поиска при изменении параметров
    const performSearch = async () => {
      if (!searchQuery.trim()) {
        setSearchResults({
          songs: [],
          artists: [],
          albums: [],
          playlists: [],
          genres: []
        });
        return;
      }

      setLoading(true);

      try {
        // TODO: Заменить на реальные API вызовы
        // Пример структуры запросов:
        // const searchResponse = await api.get(`/search`, {
        //   params: {
        //     q: searchQuery,
        //     type: filters.type,
        //     genre: filters.genre,
        //     year: filters.year,
        //     duration: filters.duration,
        //     sort: filters.sortBy,
        //     limit: 50
        //   }
        // });
        // setSearchResults(searchResponse.data);

        // Временная заглушка
        setTimeout(() => {
          setSearchResults({
            songs: [], // Заменить на реальные данные
            artists: [], // Заменить на реальные данные
            albums: [], // Заменить на реальные данные
            playlists: [], // Заменить на реальные данные
            genres: [] // Заменить на реальные данные
          });
          setLoading(false);
        }, 1000);

      } catch (error) {
        console.error('Search error:', error);
        setLoading(false);
      }
    };

    performSearch();
  }, [searchQuery, filters]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearchParams({ q: searchQuery });
    }
  };

  const handleQuickSearch = (query) => {
    setSearchQuery(query);
    setSearchParams({ q: query });
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchParams({});
    setSearchResults({
      songs: [],
      artists: [],
      albums: [],
      playlists: [],
      genres: []
    });
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const totalResults = Object.values(searchResults).reduce(
    (sum, results) => sum + results.length, 0
  );

  const renderResultsCount = () => {
    if (!searchQuery.trim()) {
      return null;
    }

    return (
      <div className="mb-4">
        <h5 className="fw-bold">
          Результаты поиска для: "{searchQuery}"
          {totalResults > 0 && (
            <Badge bg="light" text="dark" className="ms-2">
              {totalResults}
            </Badge>
          )}
        </h5>
      </div>
    );
  };

  const renderNoResults = () => {
    if (!searchQuery.trim() || loading || totalResults > 0) {
      return null;
    }

    return (
      <div className="text-center py-5">
        <FaSearch className="text-muted mb-3" size={64} />
        <h4 className="fw-bold mb-3">Ничего не найдено</h4>
        <p className="text-muted mb-4">
          Попробуйте изменить запрос или использовать другие фильтры
        </p>
        <div className="d-flex justify-content-center gap-2">
          <Button variant="outline-primary" onClick={clearSearch}>
            Очистить поиск
          </Button>
          <Button variant="primary" onClick={() => navigate('/songs')}>
            Исследовать библиотеку
          </Button>
        </div>
      </div>
    );
  };

  return (
    <Container className="py-4">
      {/* Поисковая строка */}
      <Row className="mb-5">
        <Col lg={8} className="mx-auto">
          <Form onSubmit={handleSearch}>
            <div className="position-relative">
              <Input
                type="text"
                placeholder="Поиск песен, исполнителей, альбомов, жанров..."
                value={searchQuery}
                onChange={setSearchQuery}
                icon={FaSearch}
                className="fs-5 py-3"
                autoFocus
              />
              
              {searchQuery && (
                <Button
                  variant="link"
                  className="position-absolute end-0 top-50 translate-middle-y me-3"
                  onClick={clearSearch}
                >
                  <FaTimes />
                </Button>
              )}

              {/* Предложения поиска */}
              {suggestions.length > 0 && (
                <Card className="position-absolute top-100 start-0 end-0 mt-1 shadow-lg border-0">
                  <Card.Body className="p-0">
                    {suggestions.map((suggestion, index) => (
                      <div
                        key={index}
                        className="p-3 border-bottom hover-bg"
                        onClick={() => handleQuickSearch(suggestion)}
                        style={{ cursor: 'pointer' }}
                      >
                        <div className="d-flex align-items-center">
                          <FaSearch className="text-muted me-3" />
                          <span>{suggestion}</span>
                        </div>
                      </div>
                    ))}
                  </Card.Body>
                </Card>
              )}
            </div>
          </Form>
        </Col>
      </Row>

      {/* Быстрые фильтры */}
      {searchQuery.trim() && (
        <Row className="mb-4">
          <Col>
            <div className="d-flex flex-wrap gap-2">
              <Button
                variant={filters.type === 'all' ? 'primary' : 'outline-primary'}
                size="sm"
                onClick={() => handleFilterChange('type', 'all')}
              >
                Все
              </Button>
              <Button
                variant={filters.type === 'songs' ? 'primary' : 'outline-primary'}
                size="sm"
                onClick={() => handleFilterChange('type', 'songs')}
              >
                <FaMusic className="me-1" /> Песни
              </Button>
              <Button
                variant={filters.type === 'artists' ? 'primary' : 'outline-primary'}
                size="sm"
                onClick={() => handleFilterChange('type', 'artists')}
              >
                <FaUser className="me-1" /> Исполнители
              </Button>
              <Button
                variant={filters.type === 'albums' ? 'primary' : 'outline-primary'}
                size="sm"
                onClick={() => handleFilterChange('type', 'albums')}
              >
                <FaHeadphones className="me-1" /> Альбомы
              </Button>
            </div>
          </Col>
        </Row>
      )}

      {/* Панель фильтров и сортировки */}
      {searchQuery.trim() && (
        <Card className="mb-4 border-0 shadow-sm">
          <Card.Body className="py-3">
            <Row className="g-3 align-items-center">
              <Col md={3}>
                <div className="d-flex align-items-center">
                  <FaFilter className="text-muted me-2" />
                  <span className="fw-semibold">Фильтры:</span>
                </div>
              </Col>
              
              <Col md={3}>
                <Form.Select 
                  size="sm"
                  value={filters.genre}
                  onChange={(e) => handleFilterChange('genre', e.target.value)}
                >
                  <option value="">Все жанры</option>
                  {/* TODO: Заменить на реальные жанры из API */}
                  <option value="pop">Поп</option>
                  <option value="rock">Рок</option>
                  <option value="hiphop">Хип-хоп</option>
                </Form.Select>
              </Col>
              
              <Col md={3}>
                <Form.Select 
                  size="sm"
                  value={filters.year}
                  onChange={(e) => handleFilterChange('year', e.target.value)}
                >
                  <option value="">Все года</option>
                  {Array.from({ length: 20 }, (_, i) => new Date().getFullYear() - i).map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </Form.Select>
              </Col>
              
              <Col md={3}>
                <div className="d-flex align-items-center">
                  <FaSort className="text-muted me-2" />
                  <Form.Select 
                    size="sm"
                    value={filters.sortBy}
                    onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                  >
                    <option value="relevance">По релевантности</option>
                    <option value="popular">По популярности</option>
                    <option value="new">Сначала новые</option>
                    <option value="alphabetical">По алфавиту</option>
                  </Form.Select>
                </div>
              </Col>
            </Row>
          </Card.Body>
        </Card>
      )}

      {/* Загрузка */}
      {loading && (
        <div className="py-5">
          <Spinner center message="Поиск..." />
        </div>
      )}

      {/* Результаты поиска */}
      {!loading && searchQuery.trim() && (
        <>
          {renderResultsCount()}
          
          {totalResults === 0 ? (
            renderNoResults()
          ) : (
            <Tab.Container activeKey={activeTab} onSelect={setActiveTab}>
              <Row>
                <Col lg={3}>
                  <Card className="border-0 shadow-sm mb-4">
                    <Card.Body>
                      <h6 className="fw-bold mb-3">Типы результатов</h6>
                      <Nav variant="pills" className="flex-column">
                        <Nav.Item>
                          <Nav.Link eventKey="all">
                            Все результаты
                            <Badge bg="light" text="dark" className="ms-2">
                              {totalResults}
                            </Badge>
                          </Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                          <Nav.Link eventKey="songs">
                            <FaMusic className="me-2" /> Песни
                            <Badge bg="light" text="dark" className="ms-2">
                              {searchResults.songs.length}
                            </Badge>
                          </Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                          <Nav.Link eventKey="artists">
                            <FaUser className="me-2" /> Исполнители
                            <Badge bg="light" text="dark" className="ms-2">
                              {searchResults.artists.length}
                            </Badge>
                          </Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                          <Nav.Link eventKey="albums">
                            <FaHeadphones className="me-2" /> Альбомы
                            <Badge bg="light" text="dark" className="ms-2">
                              {searchResults.albums.length}
                            </Badge>
                          </Nav.Link>
                        </Nav.Item>
                      </Nav>
                    </Card.Body>
                  </Card>

                  {/* Популярные запросы */}
                  <Card className="border-0 shadow-sm">
                    <Card.Body>
                      <h6 className="fw-bold mb-3">Популярные запросы</h6>
                      <div className="d-flex flex-wrap gap-2">
                        {['Поп', 'Рок 2024', 'Топ 100', 'Новые релизы'].map((query, index) => (
                          <Badge
                            key={index}
                            variant="light"
                            className="text-dark hover-bg p-2"
                            style={{ cursor: 'pointer' }}
                            onClick={() => handleQuickSearch(query)}
                          >
                            {query}
                          </Badge>
                        ))}
                      </div>
                    </Card.Body>
                  </Card>
                </Col>

                <Col lg={9}>
                  <Tab.Content>
                    {/* Все результаты */}
                    <Tab.Pane eventKey="all">
                      {/* Песни */}
                      {searchResults.songs.length > 0 && (
                        <Card className="border-0 shadow-sm mb-4">
                          <Card.Header className="bg-white border-0 d-flex justify-content-between align-items-center">
                            <h6 className="fw-bold mb-0">
                              <FaMusic className="me-2" /> Песни
                            </h6>
                            <Button 
                              variant="link" 
                              size="sm"
                              onClick={() => setActiveTab('songs')}
                            >
                              Показать все
                            </Button>
                          </Card.Header>
                          <Card.Body>
                            {/* TODO: Заменить на реальный список песен */}
                            <Alert variant="info">
                              Результаты поиска песен появятся здесь после подключения API
                            </Alert>
                          </Card.Body>
                        </Card>
                      )}

                      {/* Исполнители */}
                      {searchResults.artists.length > 0 && (
                        <Card className="border-0 shadow-sm mb-4">
                          <Card.Header className="bg-white border-0 d-flex justify-content-between align-items-center">
                            <h6 className="fw-bold mb-0">
                              <FaUser className="me-2" /> Исполнители
                            </h6>
                            <Button 
                              variant="link" 
                              size="sm"
                              onClick={() => setActiveTab('artists')}
                            >
                              Показать все
                            </Button>
                          </Card.Header>
                          <Card.Body>
                            {/* TODO: Заменить на реальный список исполнителей */}
                            <Alert variant="info">
                              Результаты поиска исполнителей появятся здесь после подключения API
                            </Alert>
                          </Card.Body>
                        </Card>
                      )}

                      {/* Альбомы */}
                      {searchResults.albums.length > 0 && (
                        <Card className="border-0 shadow-sm">
                          <Card.Header className="bg-white border-0 d-flex justify-content-between align-items-center">
                            <h6 className="fw-bold mb-0">
                              <FaHeadphones className="me-2" /> Альбомы
                            </h6>
                            <Button 
                              variant="link" 
                              size="sm"
                              onClick={() => setActiveTab('albums')}
                            >
                              Показать все
                            </Button>
                          </Card.Header>
                          <Card.Body>
                            {/* TODO: Заменить на реальный список альбомов */}
                            <Alert variant="info">
                              Результаты поиска альбомов появятся здесь после подключения API
                            </Alert>
                          </Card.Body>
                        </Card>
                      )}
                    </Tab.Pane>

                    {/* Песни */}
                    <Tab.Pane eventKey="songs">
                      <Card className="border-0 shadow-sm">
                        <Card.Body>
                          {searchResults.songs.length > 0 ? (
                            // TODO: Заменить на реальный список песен
                            <div className="text-center py-5">
                              <FaMusic className="text-muted mb-3" size={48} />
                              <h5 className="fw-bold mb-3">Найденные песни</h5>
                              <p className="text-muted">
                                Список песен появится после подключения API
                              </p>
                            </div>
                          ) : (
                            <div className="text-center py-5">
                              <FaMusic className="text-muted mb-3" size={48} />
                              <h5 className="fw-bold mb-3">Песни не найдены</h5>
                              <p className="text-muted">
                                Попробуйте изменить запрос или фильтры
                              </p>
                            </div>
                          )}
                        </Card.Body>
                      </Card>
                    </Tab.Pane>

                    {/* Исполнители */}
                    <Tab.Pane eventKey="artists">
                      <Card className="border-0 shadow-sm">
                        <Card.Body>
                          {searchResults.artists.length > 0 ? (
                            // TODO: Заменить на реальный список исполнителей
                            <div className="text-center py-5">
                              <FaUser className="text-muted mb-3" size={48} />
                              <h5 className="fw-bold mb-3">Найденные исполнители</h5>
                              <p className="text-muted">
                                Список исполнителей появится после подключения API
                              </p>
                            </div>
                          ) : (
                            <div className="text-center py-5">
                              <FaUser className="text-muted mb-3" size={48} />
                              <h5 className="fw-bold mb-3">Исполнители не найдены</h5>
                              <p className="text-muted">
                                Попробуйте изменить запрос или фильтры
                              </p>
                            </div>
                          )}
                        </Card.Body>
                      </Card>
                    </Tab.Pane>

                    {/* Альбомы */}
                    <Tab.Pane eventKey="albums">
                      <Card className="border-0 shadow-sm">
                        <Card.Body>
                          {searchResults.albums.length > 0 ? (
                            // TODO: Заменить на реальный список альбомов
                            <div className="text-center py-5">
                              <FaHeadphones className="text-muted mb-3" size={48} />
                              <h5 className="fw-bold mb-3">Найденные альбомы</h5>
                              <p className="text-muted">
                                Список альбомов появится после подключения API
                              </p>
                            </div>
                          ) : (
                            <div className="text-center py-5">
                              <FaHeadphones className="text-muted mb-3" size={48} />
                              <h5 className="fw-bold mb-3">Альбомы не найдены</h5>
                              <p className="text-muted">
                                Попробуйте изменить запрос или фильтры
                              </p>
                            </div>
                          )}
                        </Card.Body>
                      </Card>
                    </Tab.Pane>
                  </Tab.Content>
                </Col>
              </Row>
            </Tab.Container>
          )}
        </>
      )}

      {/* История поиска или рекомендации */}
      {!searchQuery.trim() && !loading && (
        <>
          {/* Популярные категории */}
          <Row className="mb-5">
            <Col>
              <h4 className="fw-bold mb-4">Популярные категории</h4>
              <Row>
                {[
                  { icon: FaMusic, title: 'Поп музыка', query: 'поп' },
                  { icon: FaUser, title: 'Топ исполнители', query: 'топ исполнители' },
                  { icon: FaHeadphones, title: 'Новые релизы', query: 'новые релизы 2024' },
                  { icon: FaCalendar, title: 'Чарты', query: 'чарты' }
                ].map((category, index) => (
                  <Col key={index} md={3} className="mb-4">
                    <Card 
                      className="border-0 shadow-sm hover-lift text-center"
                      onClick={() => handleQuickSearch(category.query)}
                      style={{ cursor: 'pointer' }}
                    >
                      <Card.Body className="py-4">
                        <category.icon className="text-primary mb-3" size={32} />
                        <h6 className="fw-bold">{category.title}</h6>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>

          {/* Расширенный поиск */}
          <Card className="border-0 shadow-sm mb-5">
            <Card.Body className="text-center py-5">
              <FaSearch className="text-muted mb-3" size={48} />
              <h4 className="fw-bold mb-3">Расширенный поиск</h4>
              <p className="text-muted mb-4">
                Используйте фильтры для точного поиска музыки
              </p>
              <Button variant="outline-primary" onClick={() => navigate('/songs')}>
                <FaFilter className="me-2" /> Фильтры поиска
              </Button>
            </Card.Body>
          </Card>
        </>
      )}

      <style jsx>{`
        .hover-bg:hover {
          background-color: rgba(0,0,0,0.03);
          transition: background-color 0.2s ease;
        }
        
        .hover-lift:hover {
          transform: translateY(-3px);
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
          transition: all 0.3s ease;
        }
      `}</style>
    </Container>
  );
};