import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../components/layout/Layout';
import { Card, Input, Button, Alert, Checkbox } from '../../components/ui';
import { FaEnvelope, FaLock, FaGoogle, FaFacebook } from 'react-icons/fa';

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Здесь будет API запрос
      console.log('Login data:', formData);
      
      // Имитация задержки
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Перенаправление на главную
      navigate('/');
    } catch (err) {
      setError(err.message || 'Ошибка авторизации');
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    console.log('Social login:', provider);
  };

  return (
    <AuthLayout>
      <Card className="shadow-sm border-0">
        <div className="card-body p-4 p-md-5">
          <div className="text-center mb-4">
            <h2 className="fw-bold mb-2">Вход в аккаунт</h2>
            <p className="text-muted">Введите ваши данные для входа</p>
          </div>

          {error && (
            <Alert variant="danger" className="mb-4">
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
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
              placeholder="Введите пароль"
              value={formData.password}
              onChange={(value) => handleChange('password', value)}
              icon={FaLock}
              required
              className="mb-3"
            />

            <div className="d-flex justify-content-between align-items-center mb-4">
              <Checkbox
                label="Запомнить меня"
                checked={formData.remember}
                onChange={(checked) => handleChange('remember', checked)}
              />
              <Link to="/forgot-password" className="text-decoration-none small">
                Забыли пароль?
              </Link>
            </div>

            <Button
              type="submit"
              variant="primary"
              loading={loading}
              fullWidth
              className="mb-4 py-2"
            >
              Войти
            </Button>

            <div className="text-center mb-4">
              <span className="text-muted">Или войти с помощью</span>
            </div>

            <div className="d-flex gap-3 mb-4">
              <Button
                variant="outline-danger"
                fullWidth
                onClick={() => handleSocialLogin('google')}
                className="d-flex align-items-center justify-content-center"
              >
                <FaGoogle className="me-2" />
                Google
              </Button>
              <Button
                variant="outline-primary"
                fullWidth
                onClick={() => handleSocialLogin('facebook')}
                className="d-flex align-items-center justify-content-center"
              >
                <FaFacebook className="me-2" />
                Facebook
              </Button>
            </div>

            <div className="text-center">
              <span className="text-muted">Нет аккаунта? </span>
              <Link to="/register" className="text-decoration-none fw-bold">
                Зарегистрироваться
              </Link>
            </div>
          </form>
        </div>
      </Card>
    </AuthLayout>
  );
};

export default LoginPage;