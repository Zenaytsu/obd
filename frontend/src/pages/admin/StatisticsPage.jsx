import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../../components/layout/Layout';
import { Card, Button, Spinner, Select } from '../../components/ui';
import { Container, Row, Col } from 'react-bootstrap';
import { 
  FaChartLine, 
  FaChartBar, 
  FaChartPie, 
  FaUsers, 
  FaMusic, 
  FaMoneyBill, 
  FaCalendar,
  FaDownload
} from 'react-icons/fa';
import { Bar, Pie, Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

const StatisticsPage = () => {
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState('month');
  const [stats, setStats] = useState({});

  useEffect(() => {
    setTimeout(() => {
      setStats({
        totalUsers: 24567,
        totalSongs: 123456,
        totalSingers: 5678,
        totalRevenue: 1254300,
        activeSubscriptions: 18765,
        newUsers: 345,
        songsAdded: 1234,
        revenueGrowth: 12.5,
        userGrowth: 8.2,
        
        // Chart data
        revenueData: {
          labels: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'],
          datasets: [{
            label: 'Выручка (₽)',
            data: [85000, 92000, 101000, 95000, 110000, 125000, 130000, 128000, 135000, 140000, 145000, 150000],
            backgroundColor: 'rgba(59, 130, 246, 0.5)',
            borderColor: 'rgb(59, 130, 246)',
            borderWidth: 2
          }]
        },
        
        userGrowthData: {
          labels: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'],
          datasets: [{
            label: 'Новые пользователи',
            data: [2100, 2300, 2450, 2600, 2800, 3000, 3200, 3100, 3300, 3500, 3700, 4000],
            borderColor: 'rgb(16, 185, 129)',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            tension: 0.4
          }]
        },
        
        songsByGenreData: {
          labels: ['Pop', 'Rock', 'Hip Hop', 'Electronic', 'Jazz', 'Classical', 'Country', 'Metal'],
          datasets: [{
            data: [1250, 890, 760, 540, 320, 210, 180, 430],
            backgroundColor: [
              '#3B82F6', '#EF4444', '#8B5CF6', '#10B981',
              '#F59E0B', '#6366F1', '#EC4899', '#78716C'
            ]
          }]
        },
        
        subscriptionDistributionData: {
          labels: ['Бесплатный', 'Стандарт', 'Премиум', 'Годовой', 'Семейный'],
          datasets: [{
            data: [15000, 8000, 5000, 1200, 300],
            backgroundColor: [
              '#6B7280', '#3B82F6', '#F59E0B', '#10B981', '#8B5CF6'
            ]
          }]
        },
        
        topSongs: [
          { id: 1, title: 'Summer Vibes', artist: 'Artist One', plays: 1250000 },
          { id: 2, title: 'Midnight Drive', artist: 'Artist Two', plays: 980000 },
          { id: 3, title: 'Ocean Waves', artist: 'Artist Three', plays: 890000 },
          { id: 4, title: 'Mountain High', artist: 'Artist Four', plays: 760000 },
          { id: 5, title: 'City Lights', artist: 'Artist Five', plays: 720000 }
        ],
        
        topSingers: [
          { id: 1, name: 'Singer One', songs: 45, plays: 5600000 },
          { id: 2, name: 'Singer Two', songs: 32, plays: 4300000 },
          { id: 3, name: 'Singer Three', songs: 67, plays: 4100000 },
          { id: 4, name: 'Singer Four', songs: 28, plays: 3800000 },
          { id: 5, name: 'Singer Five', songs: 39, plays: 3500000 }
        ]
      });
      setLoading(false);
    }, 2000);
  }, []);

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
    },
  };

  if (loading) {
    return (
      <AdminLayout>
        <Container className="py-5">
          <Spinner center message="Загрузка статистики..." />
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
              <FaChartLine className="me-2" />
              Статистика
            </h1>
            <p className="text-muted mb-0">
              Аналитика работы музыкального сервиса
            </p>
          </div>
          <div className="d-flex gap-2">
            <Select
              options={[
                { value: 'week', label: 'За неделю' },
                { value: 'month', label: 'За месяц' },
                { value: 'quarter', label: 'За квартал' },
                { value: 'year', label: 'За год' }
              ]}
              value={period}
              onChange={setPeriod}
              className="w-auto"
            />
            <Button variant="primary">
              <FaDownload className="me-2" />
              Экспорт
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <Row className="mb-4">
          <Col xl={3} lg={6} className="mb-3">
            <Card>
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="text-muted mb-2">Общая выручка</h6>
                    <h3 className="fw-bold mb-0">
                      {stats.totalRevenue?.toLocaleString()} ₽
                    </h3>
                    <small className={stats.revenueGrowth > 0 ? 'text-success' : 'text-danger'}>
                      ↑ {stats.revenueGrowth}% за период
                    </small>
                  </div>
                  <div className="bg-primary bg-opacity-10 p-3 rounded-circle">
                    <FaMoneyBill className="text-primary" size={24} />
                  </div>
                </div>
              </div>
            </Card>
          </Col>
          <Col xl={3} lg={6} className="mb-3">
            <Card>
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="text-muted mb-2">Всего пользователей</h6>
                    <h3 className="fw-bold mb-0">
                      {stats.totalUsers?.toLocaleString()}
                    </h3>
                    <small className={stats.userGrowth > 0 ? 'text-success' : 'text-danger'}>
                      ↑ {stats.userGrowth}% за период
                    </small>
                  </div>
                  <div className="bg-success bg-opacity-10 p-3 rounded-circle">
                    <FaUsers className="text-success" size={24} />
                  </div>
                </div>
              </div>
            </Card>
          </Col>
          <Col xl={3} lg={6} className="mb-3">
            <Card>
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="text-muted mb-2">Всего песен</h6>
                    <h3 className="fw-bold mb-0">
                      {stats.totalSongs?.toLocaleString()}
                    </h3>
                    <small className="text-success">
                      +{stats.songsAdded} новых
                    </small>
                  </div>
                  <div className="bg-warning bg-opacity-10 p-3 rounded-circle">
                    <FaMusic className="text-warning" size={24} />
                  </div>
                </div>
              </div>
            </Card>
          </Col>
          <Col xl={3} lg={6} className="mb-3">
            <Card>
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="text-muted mb-2">Активные подписки</h6>
                    <h3 className="fw-bold mb-0">
                      {stats.activeSubscriptions?.toLocaleString()}
                    </h3>
                    <small className="text-muted">
                      {((stats.activeSubscriptions / stats.totalUsers) * 100).toFixed(1)}% конверсия
                    </small>
                  </div>
                  <div className="bg-info bg-opacity-10 p-3 rounded-circle">
                    <FaChartLine className="text-info" size={24} />
                  </div>
                </div>
              </div>
            </Card>
          </Col>
        </Row>

        {/* Charts Row 1 */}
        <Row className="mb-4">
          <Col lg={8} className="mb-4">
            <Card className="h-100">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h5 className="mb-0">
                  <FaChartBar className="me-2" />
                  Выручка по месяцам
                </h5>
                <small className="text-muted">За последние 12 месяцев</small>
              </div>
              <div className="card-body">
                <Bar data={stats.revenueData} options={chartOptions} height={100} />
              </div>
            </Card>
          </Col>
          <Col lg={4} className="mb-4">
            <Card className="h-100">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h5 className="mb-0">
                  <FaChartPie className="me-2" />
                  Распределение подписок
                </h5>
              </div>
              <div className="card-body d-flex align-items-center justify-content-center">
                <Doughnut 
                  data={stats.subscriptionDistributionData} 
                  options={{
                    ...chartOptions,
                    plugins: {
                      ...chartOptions.plugins,
                      legend: {
                        position: 'right'
                      }
                    }
                  }} 
                  height={200}
                />
              </div>
            </Card>
          </Col>
        </Row>

        {/* Charts Row 2 */}
        <Row className="mb-4">
          <Col lg={6} className="mb-4">
            <Card className="h-100">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h5 className="mb-0">
                  <FaChartLine className="me-2" />
                  Рост пользователей
                </h5>
                <small className="text-muted">За последние 12 месяцев</small>
              </div>
              <div className="card-body">
                <Line data={stats.userGrowthData} options={chartOptions} height={100} />
              </div>
            </Card>
          </Col>
          <Col lg={6} className="mb-4">
            <Card className="h-100">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h5 className="mb-0">
                  <FaChartPie className="me-2" />
                  Песни по жанрам
                </h5>
              </div>
              <div className="card-body">
                <Pie 
                  data={stats.songsByGenreData} 
                  options={{
                    ...chartOptions,
                    plugins: {
                      ...chartOptions.plugins,
                      legend: {
                        position: 'right'
                      }
                    }
                  }} 
                  height={100}
                />
              </div>
            </Card>
          </Col>
        </Row>

        {/* Top Lists */}
        <Row className="mb-4">
          <Col lg={6} className="mb-4">
            <Card className="h-100">
              <div className="card-header">
                <h5 className="mb-0">
                  <FaMusic className="me-2" />
                  Топ-5 песен
                </h5>
              </div>
              <div className="card-body">
                <div className="list-group list-group-flush">
                  {stats.topSongs?.map((song, index) => (
                    <div key={song.id} className="list-group-item d-flex align-items-center">
                      <div className="text-muted me-3" style={{ width: '30px' }}>
                        {index + 1}
                      </div>
                      <div className="flex-grow-1">
                        <div className="fw-bold">{song.title}</div>
                        <small className="text-muted">{song.artist}</small>
                      </div>
                      <div className="text-primary fw-bold">
                        {song.plays.toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </Col>
          <Col lg={6} className="mb-4">
            <Card className="h-100">
              <div className="card-header">
                <h5 className="mb-0">
                  <FaUsers className="me-2" />
                  Топ-5 исполнителей
                </h5>
              </div>
              <div className="card-body">
                <div className="list-group list-group-flush">
                  {stats.topSingers?.map((singer, index) => (
                    <div key={singer.id} className="list-group-item d-flex align-items-center">
                      <div className="text-muted me-3" style={{ width: '30px' }}>
                        {index + 1}
                      </div>
                      <div className="flex-grow-1">
                        <div className="fw-bold">{singer.name}</div>
                        <small className="text-muted">{singer.songs} песен</small>
                      </div>
                      <div className="text-primary fw-bold">
                        {(singer.plays / 1000000).toFixed(1)}M
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </Col>
        </Row>

        {/* Additional Stats */}
        <Row>
          <Col md={4} className="mb-4">
            <Card>
              <div className="card-body text-center">
                <FaCalendar className="display-6 text-info mb-3" />
                <h3 className="fw-bold">92.5%</h3>
                <small className="text-muted">Средняя доступность сервиса</small>
              </div>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card>
              <div className="card-body text-center">
                <FaMusic className="display-6 text-success mb-3" />
                <h3 className="fw-bold">4.8</h3>
                <small className="text-muted">Средняя оценка приложения</small>
              </div>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card>
              <div className="card-body text-center">
                <FaChartLine className="display-6 text-warning mb-3" />
                <h3 className="fw-bold">+15.2%</h3>
                <small className="text-muted">Рост аудитории за год</small>
              </div>
            </Card>
          </Col>
        </Row>
      </Container>
    </AdminLayout>
  );
};

export default StatisticsPage;