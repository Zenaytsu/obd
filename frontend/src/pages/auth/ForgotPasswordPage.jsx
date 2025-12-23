import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../components/layout/Layout';
import { Card, Input, Button, Alert } from '../../components/ui';
import { FaEnvelope, FaCheck, FaArrowLeft } from 'react-icons/fa';

const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: ввод email, 2: ввод кода, 3: новый пароль
  const [formData, setFormData] = useState({
    email: '',
    code: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmitEmail = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Здесь будет API запрос для отправки кода
      console.log('Request code for:', formData.email);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStep(2);
      setSuccess('Код подтверждения отправлен на вашу почту');
    } catch (err) {
      setError(err.message || 'Ошибка отправки кода');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitCode = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Здесь будет проверка кода
      console.log('Verify code:', formData.code);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStep(3);
      setSuccess('Код подтвержден');
    } catch (err) {
      setError('Неверный код подтверждения');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitNewPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Валидация
    if (formData.newPassword !== formData.confirmPassword) {
      setError('Пароли не совпадают');
      setLoading(false);
      return;
    }

    if (formData.newPassword.length < 6) {
      setError('Пароль должен содержать минимум 6 символов');
      setLoading(false);
      return;
    }

    try {
      // Здесь будет API запрос для смены пароля
      console.log('Change password for:', formData.email);
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setSuccess('Пароль успешно изменен! Вы будете перенаправлены на страницу входа.');
      
      // Перенаправление через 2 секунды
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      setError(err.message || 'Ошибка изменения пароля');
    } finally {
      setLoading(false);
    }
  };

  const renderStep1 = () => (
    <>
      <div className="text-center mb-4">
        <h2 className="fw-bold mb-2">Восстановление пароля</h2>
        <p className="text-muted">
          Введите email, указанный при регистрации. Мы отправим код для восстановления пароля.
        </p>
      </div>

      <form onSubmit={handleSubmitEmail}>
        <Input
          label="Email"
          type="email"
          placeholder="Введите ваш email"
          value={formData.email}
          onChange={(value) => handleChange('email', value)}
          icon={FaEnvelope}
          required
          className="mb-4"
        />

        <Button
          type="submit"
          variant="primary"
          loading={loading}
          fullWidth
          className="mb-4 py-2"
        >
          Отправить код
        </Button>
      </form>
    </>
  );

  const renderStep2 = () => (
    <>
      <div className="text-center mb-4">
        <h2 className="fw-bold mb-2">Подтверждение email</h2>
        <p className="text-muted">
          Мы отправили код на <strong>{formData.email}</strong><br />
          Введите 6-значный код из письма
        </p>
      </div>

      <form onSubmit={handleSubmitCode}>
        <Input
          label="Код подтверждения"
          placeholder="Введите 6-значный код"
          value={formData.code}
          onChange={(value) => handleChange('code', value)}
          required
          maxLength={6}
          className="mb-4 text-center"
          inputClassName="text-center"
        />

        <div className="d-flex gap-2 mb-4">
          <Button
            variant="outline-secondary"
            fullWidth
            onClick={() => setStep(1)}
          >
            <FaArrowLeft className="me-2" />
            Назад
          </Button>
          <Button
            type="submit"
            variant="primary"
            loading={loading}
            fullWidth
          >
            Подтвердить
          </Button>
        </div>

        <div className="text-center">
          <Button
            variant="link"
            onClick={() => console.log('Resend code')}
          >
            Отправить код еще раз
          </Button>
        </div>
      </form>
    </>
  );

  const renderStep3 = () => (
    <>
      <div className="text-center mb-4">
        <h2 className="fw-bold mb-2">Новый пароль</h2>
        <p className="text-muted">
          Придумайте новый пароль для вашего аккаунта
        </p>
      </div>

      <form onSubmit={handleSubmitNewPassword}>
        <Input
          label="Новый пароль"
          type="password"
          placeholder="Придумайте новый пароль"
          value={formData.newPassword}
          onChange={(value) => handleChange('newPassword', value)}
          icon={FaCheck}
          required
          className="mb-3"
        />

        <Input
          label="Подтверждение пароля"
          type="password"
          placeholder="Повторите новый пароль"
          value={formData.confirmPassword}
          onChange={(value) => handleChange('confirmPassword', value)}
          icon={FaCheck}
          required
          className="mb-4"
        />

        <div className="d-flex gap-2 mb-4">
          <Button
            variant="outline-secondary"
            fullWidth
            onClick={() => setStep(2)}
          >
            <FaArrowLeft className="me-2" />
            Назад
          </Button>
          <Button
            type="submit"
            variant="primary"
            loading={loading}
            fullWidth
          >
            Сохранить пароль
          </Button>
        </div>
      </form>
    </>
  );

  return (
    <AuthLayout>
      <Card className="shadow-sm border-0">
        <div className="card-body p-4 p-md-5">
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

          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3()}

          <div className="text-center mt-4">
            <Link to="/login" className="text-decoration-none">
              <Button variant="link">
                <FaArrowLeft className="me-2" />
                Вернуться к входу
              </Button>
            </Link>
          </div>

          <div className="text-center mt-3">
            <span className="text-muted small">
              Нет аккаунта?{' '}
              <Link to="/register" className="text-decoration-none">
                Зарегистрируйтесь
              </Link>
            </span>
          </div>
        </div>
      </Card>
    </AuthLayout>
  );
};

export default ForgotPasswordPage;