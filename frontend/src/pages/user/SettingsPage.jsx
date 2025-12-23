import React, { useState, useEffect } from 'react';
import { Layout } from '../../components/layout/Layout';
import { Card, Input, Button, Alert, Switch, Select } from '../../components/ui';
import { Container, Row, Col, Tab, Tabs, Form } from 'react-bootstrap';
import { FaUser, FaLock, FaBell, FaPalette, FaSave, FaImage } from 'react-icons/fa';

const SettingsPage = () => {
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [formData, setFormData] = useState({
    // Profile
    name: '',
    username: '',
    email: '',
    bio: '',
    avatar: null,
    
    // Security
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    
    // Notifications
    emailNotifications: true,
    pushNotifications: true,
    newSongsNotification: true,
    concertNotifications: false,
    newsletter: true,
    
    // Appearance
    theme: 'light',
    language: 'ru',
    playerSize: 'medium',
    showLyrics: true,
    autoPlay: true,
    
    // Privacy
    profileVisibility: 'public',
    showListeningHistory: true,
    allowMessages: true,
    showOnlineStatus: true
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  useEffect(() => {
    // Имитация загрузки данных пользователя
    setTimeout(() => {
      setFormData(prev => ({
        ...prev,
        name: 'Иван Иванов',
        username: 'music_lover',
        email: 'ivan@example.com',
        bio: 'Люблю музыку разных жанров, особенно рок и джаз.'
      }));
    }, 500);
  }, []);

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    // Очищаем ошибку при изменении поля
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (activeTab === 'profile') {
      if (!formData.name.trim()) newErrors.name = 'Имя обязательно';
      if (!formData.email.trim()) newErrors.email = 'Email обязателен';
      if (!formData.username.trim()) newErrors.username = 'Имя пользователя обязательно';
    }

    if (activeTab === 'security') {
      if (formData.newPassword && formData.newPassword.length < 6) {
        newErrors.newPassword = 'Пароль должен содержать минимум 6 символов';
      }
      if (formData.newPassword !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Пароли не совпадают';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess('');

    if (!validateForm()) {
      setLoading(false);
      return;
    }

    try {
      // Здесь будет API запрос
      console.log('Save settings:', formData);
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setSuccess('Настройки успешно сохранены!');
    } catch (err) {
      setErrors({ general: err.message || 'Ошибка сохранения настроек' });
    } finally {
      setLoading(false);
    }
  };

  const renderProfileTab = () => (
    <Row>
      <Col lg={8}>
        <Card>
          <div className="card-body">
            <h5 className="card-title mb-4">Основная информация</h5>
            
            <Form onSubmit={handleSubmit}>
              <Row>
                <Col md={6}>
                  <Input
                    label="Имя"
                    value={formData.name}
                    onChange={(value) => handleChange('name', value)}
                    error={errors.name}
                    required
                    className="mb-3"
                  />
                </Col>
                <Col md={6}>
                  <Input
                    label="Имя пользователя"
                    value={formData.username}
                    onChange={(value) => handleChange('username', value)}
                    error={errors.username}
                    required
                    className="mb-3"
                  />
                </Col>
              </Row>

              <Input
                label="Email"
                type="email"
                value={formData.email}
                onChange={(value) => handleChange('email', value)}
                error={errors.email}
                required
                className="mb-3"
              />

              <div className="mb-3">
                <label className="form-label">Аватар</label>
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-light rounded-circle d-flex align-items-center justify-content-center"
                       style={{ width: '80px', height: '80px' }}>
                    {formData.avatar ? (
                      <img 
                        src={formData.avatar} 
                        alt="Avatar" 
                        className="rounded-circle w-100 h-100"
                        style={{ objectFit: 'cover' }}
                      />
                    ) : (
                      <FaUser size={32} className="text-muted" />
                    )}
                  </div>
                  <div>
                    <Button variant="outline-secondary" size="sm">
                      <FaImage className="me-2" />
                      Загрузить фото
                    </Button>
                    <div className="text-muted small mt-1">
                      Рекомендуемый размер: 400×400px
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">О себе</label>
                <textarea
                  className="form-control"
                  rows={4}
                  value={formData.bio}
                  onChange={(e) => handleChange('bio', e.target.value)}
                  placeholder="Расскажите о себе..."
                />
              </div>
            </Form>
          </div>
        </Card>
      </Col>
      <Col lg={4}>
        <Card>
          <div className="card-body">
            <h6 className="card-title mb-3">Советы по профилю</h6>
            <ul className="list-unstyled small">
              <li className="mb-2">• Используйте настоящее имя для доверия</li>
              <li className="mb-2">• Добавьте фото профиля</li>
              <li className="mb-2">• Расскажите о своих музыкальных предпочтениях</li>
              <li className="mb-2">• Обновляйте информацию регулярно</li>
            </ul>
          </div>
        </Card>
      </Col>
    </Row>
  );

  const renderSecurityTab = () => (
    <Card>
      <div className="card-body">
        <h5 className="card-title mb-4">Безопасность</h5>
        
        <Form onSubmit={handleSubmit}>
          <Input
            label="Текущий пароль"
            type="password"
            value={formData.currentPassword}
            onChange={(value) => handleChange('currentPassword', value)}
            icon={FaLock}
            className="mb-3"
          />

          <Input
            label="Новый пароль"
            type="password"
            value={formData.newPassword}
            onChange={(value) => handleChange('newPassword', value)}
            error={errors.newPassword}
            icon={FaLock}
            className="mb-3"
          />

          <Input
            label="Подтверждение пароля"
            type="password"
            value={formData.confirmPassword}
            onChange={(value) => handleChange('confirmPassword', value)}
            error={errors.confirmPassword}
            icon={FaLock}
            className="mb-4"
          />

          <div className="alert alert-info">
            <small>
              <strong>Совет по безопасности:</strong> Используйте сложные пароли, содержащие буквы, цифры и специальные символы.
            </small>
          </div>
        </Form>
      </div>
    </Card>
  );

  const renderNotificationsTab = () => (
    <Card>
      <div className="card-body">
        <h5 className="card-title mb-4">
          <FaBell className="me-2" />
          Уведомления
        </h5>
        
        <Form onSubmit={handleSubmit}>
          <div className="mb-4">
            <h6 className="mb-3">Типы уведомлений</h6>
            <Switch
              label="Email уведомления"
              checked={formData.emailNotifications}
              onChange={(checked) => handleChange('emailNotifications', checked)}
              className="mb-3"
            />
            <Switch
              label="Push-уведомления"
              checked={formData.pushNotifications}
              onChange={(checked) => handleChange('pushNotifications', checked)}
              className="mb-3"
            />
            <Switch
              label="Уведомления о новых песнях"
              checked={formData.newSongsNotification}
              onChange={(checked) => handleChange('newSongsNotification', checked)}
              className="mb-3"
            />
            <Switch
              label="Уведомления о концертах"
              checked={formData.concertNotifications}
              onChange={(checked) => handleChange('concertNotifications', checked)}
              className="mb-3"
            />
            <Switch
              label="Рассылка новостей"
              checked={formData.newsletter}
              onChange={(checked) => handleChange('newsletter', checked)}
            />
          </div>

          <div className="alert alert-warning">
            <small>
              Вы можете настроить, какие уведомления вы хотите получать. Отключение ненужных уведомлений поможет сосредоточиться на музыке.
            </small>
          </div>
        </Form>
      </div>
    </Card>
  );

  const renderAppearanceTab = () => (
    <Row>
      <Col lg={8}>
        <Card>
          <div className="card-body">
            <h5 className="card-title mb-4">
              <FaPalette className="me-2" />
              Внешний вид
            </h5>
            
            <Form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <Select
                    label="Тема"
                    options={[
                      { value: 'light', label: 'Светлая' },
                      { value: 'dark', label: 'Темная' },
                      { value: 'auto', label: 'Авто' }
                    ]}
                    value={formData.theme}
                    onChange={(value) => handleChange('theme', value)}
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <Select
                    label="Язык"
                    options={[
                      { value: 'ru', label: 'Русский' },
                      { value: 'en', label: 'English' },
                      { value: 'es', label: 'Español' }
                    ]}
                    value={formData.language}
                    onChange={(value) => handleChange('language', value)}
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Размер плеера</label>
                <div className="d-flex gap-2">
                  {['small', 'medium', 'large'].map((size) => (
                    <Button
                      key={size}
                      variant={formData.playerSize === size ? 'primary' : 'outline-secondary'}
                      onClick={() => handleChange('playerSize', size)}
                    >
                      {size === 'small' && 'Маленький'}
                      {size === 'medium' && 'Средний'}
                      {size === 'large' && 'Большой'}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <Switch
                  label="Показывать текст песен"
                  checked={formData.showLyrics}
                  onChange={(checked) => handleChange('showLyrics', checked)}
                  className="mb-3"
                />
                <Switch
                  label="Автовоспроизведение следующей песни"
                  checked={formData.autoPlay}
                  onChange={(checked) => handleChange('autoPlay', checked)}
                />
              </div>
            </Form>
          </div>
        </Card>
      </Col>
      <Col lg={4}>
        <Card>
          <div className="card-body">
            <h6 className="card-title mb-3">Предпросмотр темы</h6>
            <div className={`border rounded p-3 ${formData.theme === 'dark' ? 'bg-dark text-light' : 'bg-light'}`}>
              <div className="d-flex align-items-center mb-3">
                <div className="bg-secondary rounded-circle me-2" style={{ width: '40px', height: '40px' }}></div>
                <div>
                  <div className="fw-bold">Название песни</div>
                  <small>Исполнитель</small>
                </div>
              </div>
              <div className="progress mb-2" style={{ height: '4px' }}>
                <div className="progress-bar" style={{ width: '30%' }}></div>
              </div>
              <div className="d-flex justify-content-between small">
                <span>1:15</span>
                <span>3:45</span>
              </div>
            </div>
          </div>
        </Card>
      </Col>
    </Row>
  );

  const renderPrivacyTab = () => (
    <Card>
      <div className="card-body">
        <h5 className="card-title mb-4">Приватность</h5>
        
        <Form onSubmit={handleSubmit}>
          <div className="mb-4">
            <Select
              label="Видимость профиля"
              options={[
                { value: 'public', label: 'Публичный (видят все)' },
                { value: 'private', label: 'Приватный (только друзья)' },
                { value: 'hidden', label: 'Скрытый (никто)' }
              ]}
              value={formData.profileVisibility}
              onChange={(value) => handleChange('profileVisibility', value)}
              className="mb-3"
            />
          </div>

          <div className="mb-4">
            <h6 className="mb-3">Настройки активности</h6>
            <Switch
              label="Показывать историю прослушиваний"
              checked={formData.showListeningHistory}
              onChange={(checked) => handleChange('showListeningHistory', checked)}
              className="mb-3"
            />
            <Switch
              label="Разрешить сообщения от других пользователей"
              checked={formData.allowMessages}
              onChange={(checked) => handleChange('allowMessages', checked)}
              className="mb-3"
            />
            <Switch
              label="Показывать статус онлайн"
              checked={formData.showOnlineStatus}
              onChange={(checked) => handleChange('showOnlineStatus', checked)}
            />
          </div>

          <div className="alert alert-info">
            <small>
              <strong>Защита ваших данных:</strong> Эти настройки помогают контролировать, какая информация о вас доступна другим пользователям.
            </small>
          </div>
        </Form>
      </div>
    </Card>
  );

  return (
    <Layout>
      <Container className="py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="fw-bold">Настройки</h1>
          <Button
            variant="primary"
            loading={loading}
            onClick={handleSubmit}
          >
            <FaSave className="me-2" />
            Сохранить изменения
          </Button>
        </div>

        {errors.general && (
          <Alert variant="danger" className="mb-4">
            {errors.general}
          </Alert>
        )}

        {success && (
          <Alert variant="success" className="mb-4">
            {success}
          </Alert>
        )}

        <Tabs
          activeKey={activeTab}
          onSelect={(k) => setActiveTab(k)}
          className="mb-4"
        >
          <Tab eventKey="profile" title="Профиль" icon={FaUser}>
            {renderProfileTab()}
          </Tab>
          <Tab eventKey="security" title="Безопасность" icon={FaLock}>
            {renderSecurityTab()}
          </Tab>
          <Tab eventKey="notifications" title="Уведомления" icon={FaBell}>
            {renderNotificationsTab()}
          </Tab>
          <Tab eventKey="appearance" title="Внешний вид" icon={FaPalette}>
            {renderAppearanceTab()}
          </Tab>
          <Tab eventKey="privacy" title="Приватность" icon={FaLock}>
            {renderPrivacyTab()}
          </Tab>
        </Tabs>

        <Card className="border-warning">
          <div className="card-body">
            <h6 className="card-title text-warning">Дополнительные настройки</h6>
            <div className="d-flex gap-2">
              <Button variant="outline-warning" size="sm">
                Экспорт данных
              </Button>
              <Button variant="outline-danger" size="sm">
                Удалить аккаунт
              </Button>
            </div>
          </div>
        </Card>
      </Container>
    </Layout>
  );
};

// Добавляем поддержку иконок во вкладки
const Tab = ({ icon: Icon, title, children, ...props }) => {
  return (
    <div {...props} className="tab-pane">
      {children}
    </div>
  );
};

export default SettingsPage;