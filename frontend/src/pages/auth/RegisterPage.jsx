import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../components/layout/Layout';
import { Card, Input, Button, Alert, Radio } from '../../components/ui';
import { FaUser, FaEnvelope, FaLock, FaCheck } from 'react-icons/fa';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: 'listener'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    // Валидация
    if (formData.password !== formData.confirmPassword) {
      setError('Пароли не совпадают');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Пароль должен содержать минимум 6 символов');
      setLoading(false);
      return;
    }

    try {
      // Здесь будет API запрос
      console.log('Register data:', formData);
      
      // Имитация задержки
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setSuccess('Регистрация успешна! Проверьте вашу почту для подтверждения.');
      
      // Перенаправление через 2 секунды
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      setError(err.message || 'Ошибка регистрации');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <Card className="shadow-sm border-0">
        <div className="card-body p-4 p-md-5">
          <div className="text-center mb-4">
            <h2 className="fw-bold mb-2">Создать аккаунт</h2>
            <p className="text-muted">Заполните форму для регистрации</p>
          </div>

          {error && (
            <Alert variant="danger" className="mb-4">
              {error}
            </Alert>
          )}

          {success && (
            <Alert variant="success" className="mb-4">
              {success}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <Input
              label="Имя пользователя"
              placeholder="Введите ваше имя"
              value={formData.username}
              onChange={(value) => handleChange('username', value)}
              icon={FaUser}
              required
              className="mb-3"
            />

            <Input
              label="Email"
              type="email"
              placeholder="Введите ваш email"
              value={formData.email}
              onChange={(value) => handleChange('email', value)}
              icon={FaEnvelope}
              required
              className="mb-3"
            />

            <Input
              label="Пароль"
              type="password"
              placeholder="Придумайте пароль"
              value={formData.password}
              onChange={(value) => handleChange('password', value)}
              icon={FaLock}
              required
              className="mb-3"
            />

            <Input
              label="Подтверждение пароля"
              type="password"
              placeholder="Повторите пароль"
              value={formData.confirmPassword}
              onChange={(value) => handleChange('confirmPassword', value)}
              icon={FaCheck}
              required
              className="mb-4"
            />

            <div className="mb-4">
              <label className="form-label fw-bold">Тип аккаунта</label>
              <Radio
                options={[
                  { value: 'listener', label: 'Слушатель' },
                  { value: 'singer', label: 'Исполнитель' }
                ]}
                value={formData.userType}
                onChange={(value) => handleChange('userType', value)}
                inline
              />
            </div>

            <div className="mb-4">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  required
                  id="terms"
                />
                <label className="form-check-label small" htmlFor="terms">
                  Я соглашаюсь с <a href="/terms" className="text-decoration-none">условиями использования</a> и <a href="/privacy" className="text-decoration-none">политикой конфиденциальности</a>
                </label>
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              loading={loading}
              fullWidth
              className="mb-4 py-2"
            >
              Зарегистрироваться
            </Button>

            <div className="text-center">
              <span className="text-muted">Уже есть аккаунт? </span>
              <Link to="/login" className="text-decoration-none fw-bold">
                Войти
              </Link>
            </div>
          </form>
        </div>
      </Card>
    </AuthLayout>
  );
};

export default RegisterPage;   