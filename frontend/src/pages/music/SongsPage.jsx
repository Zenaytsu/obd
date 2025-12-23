import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../../components/layout/Layout';
import { Card, Input, Button, Select, Badge, Spinner, DataTable } from '../../components/ui';
import { Container, Row, Col, Pagination as BootstrapPagination } from 'react-bootstrap';
import { FaSearch, FaFilter, FaPlay, FaHeart, FaMusic, FaSort } from 'react-icons/fa';

const SongsPage = () => {
  const [loading, setLoading] = useState(true);
  const [songs, setSongs] = useState([]);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({
    genre: '',
    language: '',
    sortBy: 'popular'
  });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    // Имитация загрузки данных
    setTimeout(() => {
      const mockSongs = Array.from({ length: 50 }, (_, i) => ({
        id: i + 1,
        title: `Song Title ${i + 1}`,
        artist: `Artist ${(i % 10) + 1}`,
        album: `Album ${(i % 5) + 1}`,
        duration: `${3 + (i % 3)}:${(i * 7) % 60}`.padStart(4, '0'),
        genre: ['Pop', 'Rock', 'Hip Hop', 'Electronic', 'Jazz'][i % 5],
        language: ['Русский', 'Английский', 'Испанский'][i % 3],
        plays: Math.floor(Math.random() * 1000000),
        rating: (4 + Math.random()).toFixed(1)
      }));
      setSongs(mockSongs);
      setLoading(false);
    }, 1500);
  }, []);

  const filteredSongs = songs.filter(song => {
    if (search && !song.title.toLowerCase().includes(search.toLowerCase()) && 
        !song.artist.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    if (filters.genre && song.genre !== filters.genre) return false;
    if (filters.language && song.language !== filters.language) return false;
    return true;
  });

  const sortedSongs = [...filteredSongs].sort((a, b) => {
    switch (filters.sortBy) {
      case 'popular':
        return b.plays - a.plays;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return b.id - a.id;
      case 'title':
        return a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });

  const totalPages = Math.ceil(sortedSongs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedSongs = sortedSongs.slice(startIndex, startIndex + itemsPerPage);

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }));
    setCurrentPage(1);
  };

  const columns = [
    { 
      key: 'id', 
      title: '#',
      width: '50px',
      render: (value) => <span className="text-muted">{value}</span>
    },
    { 
      key: 'title', 
      title: 'Название',
      render: (value, song) => (
        <div className="d-flex align-items-center">
          <div className="bg-light rounded p-2 me-3">
            <FaMusic />
          </div>
          <div>
            <div className="fw-bold">{value}</div>
            <small className="text-muted">{song.artist}</small>
          </div>
        </div>
      )
    },
    { 
      key: 'album', 
      title: 'Альбом',
      render: (value) => (
        <Link to={`/albums/${value}`} className="text-decoration-none">
          {value}
        </Link>
      )
    },
    { 
      key: 'genre', 
      title: 'Жанр',
      render: (value) => <Badge variant="secondary">{value}</Badge>
    },
    { 
      key: 'duration', 
      title: 'Длительность',
      align: 'center'
    },
    { 
      key: 'rating', 
      title: 'Рейтинг',
      align: 'center',
      render: (value) => (
        <div className="d-flex align-items-center justify-content-center">
          <FaStar className="text-warning me-1" />
          <span>{value}</span>
        </div>
      )
    },
    { 
      key: 'actions', 
      title: 'Действия',
      align: 'center',
      render: (_, song) => (
        <div className="d-flex gap-2 justify-content-center">
          <Button
            variant="outline-primary"
            size="sm"
            onClick={() => console.log('Play:', song.title)}
          >
            <FaPlay />
          </Button>
          <Button
            variant="outline-danger"
            size="sm"
            onClick={() => console.log('Add to favorites:', song.title)}
          >
            <FaHeart />
          </Button>
          <Link to={`/songs/${song.id}`}>
            <Button variant="outline-secondary" size="sm">
              Подробнее
            </Button>
          </Link>
        </div>
      )
    }
  ];

  if (loading) {
    return (
      <Layout>
        <Container className="py-5">
          <Spinner center message="Загрузка песен..." />
        </Container>
      </Layout>
    );
  }

  return (
    <Layout>
      <Container className="py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="fw-bold">Песни</h1>
          <div>
            <span className="text-muted me-3">
              Найдено: {filteredSongs.length} песен
            </span>
          </div>
        </div>

        {/* Filters Card */}
        <Card className="mb-4">
          <div className="card-body">
            <Row className="g-3">
              <Col md={4}>
                <Input
                  placeholder="Поиск песен или исполнителей"
                  value={search}
                  onChange={setSearch}
                  icon={FaSearch}
                />
              </Col>
              <Col md={2}>
                <Select
                  placeholder="Жанр"
                  options={[
                    { value: '', label: 'Все жанры' },
                    { value: 'Pop', label: 'Поп' },
                    { value: 'Rock', label: 'Рок' },
                    { value: 'Hip Hop', label: 'Хип-хоп' },
                    { value: 'Electronic', label: 'Электроника' },
                    { value: 'Jazz', label: 'Джаз' }
                  ]}
                  value={filters.genre}
                  onChange={(value) => handleFilterChange('genre', value)}
                />
              </Col>
              <Col md={2}>
                <Select
                  placeholder="Язык"
                  options={[
                    { value: '', label: 'Все языки' },
                    { value: 'Русский', label: 'Русский' },
                    { value: 'Английский', label: 'Английский' },
                    { value: 'Испанский', label: 'Испанский' }
                  ]}
                  value={filters.language}
                  onChange={(value) => handleFilterChange('language', value)}
                />
              </Col>
              <Col md={2}>
                <Select
                  placeholder="Сортировка"
                  options={[
                    { value: 'popular', label: 'По популярности' },
                    { value: 'rating', label: 'По рейтингу' },
                    { value: 'newest', label: 'Сначала новые' },
                    { value: 'title', label: 'По названию' }
                  ]}
                  value={filters.sortBy}
                  onChange={(value) => handleFilterChange('sortBy', value)}
                  icon={FaSort}
                />
              </Col>
              <Col md={2} className="d-flex align-items-end">
                <Button variant="primary" fullWidth>
                  <FaFilter className="me-2" />
                  Фильтровать
                </Button>
              </Col>
            </Row>
          </div>
        </Card>

        {/* Songs Table */}
        <Card>
          <div className="card-body">
            <DataTable
              columns={columns}
              data={paginatedSongs}
              keyField="id"
              hover
              striped
              responsive
              onRowClick={(song) => console.log('Selected song:', song)}
            />

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="d-flex justify-content-center mt-4">
                <BootstrapPagination>
                  <BootstrapPagination.First 
                    onClick={() => setCurrentPage(1)} 
                    disabled={currentPage === 1}
                  />
                  <BootstrapPagination.Prev 
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} 
                    disabled={currentPage === 1}
                  />
                  
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum;
                    if (totalPages <= 5) {
                      pageNum = i + 1;
                    } else if (currentPage <= 3) {
                      pageNum = i + 1;
                    } else if (currentPage >= totalPages - 2) {
                      pageNum = totalPages - 4 + i;
                    } else {
                      pageNum = currentPage - 2 + i;
                    }
                    
                    return (
                      <BootstrapPagination.Item
                        key={pageNum}
                        active={pageNum === currentPage}
                        onClick={() => setCurrentPage(pageNum)}
                      >
                        {pageNum}
                      </BootstrapPagination.Item>
                    );
                  })}
                  
                  <BootstrapPagination.Next 
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} 
                    disabled={currentPage === totalPages}
                  />
                  <BootstrapPagination.Last 
                    onClick={() => setCurrentPage(totalPages)} 
                    disabled={currentPage === totalPages}
                  />
                </BootstrapPagination>
              </div>
            )}
          </div>
        </Card>
      </Container>
    </Layout>
  );
};

export default SongsPage;