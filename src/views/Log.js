
import React, { useState } from 'react';
import './Log.css';

function Log({ setPage }) {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleLogin = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch('http://127.0.0.1:9001/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ login, password })
      });

      const result = await response.json();
      if (response.ok) {
        localStorage.setItem('token', result.token);
        setMessage('Успешная авторизация!');
        alert('Успешная авторизация!.');
        setPage('Main');
      } else {
        setMessage(result.message || 'Ошибка авторизации');
      }
    } catch (err) {
      console.error('Network error:', err);
      setMessage('Сервер недоступен');
    }
  };

  return (
    <div className="Log">
      <section>
        <form onSubmit={handleLogin}>
          <h1>Авторизация</h1>
          <label htmlFor="login">Логин</label><br />
          <input id="login" type="text" value={login} onChange={e => setLogin(e.target.value)} required /><br /><br />
          <label htmlFor="password">Пароль</label><br />
          <input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} required /><br /><br />
          <button type="submit">Войти</button>
          <p>{message}</p>
        </form>
      </section>
    </div>
  );
}

export default Log;
