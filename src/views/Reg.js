import React, { useState } from 'react';
import './Reg.css';

function Reg({ message }) {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [fio, setFio] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');

  function handleRegister(event) {
    event.preventDefault();

    if (!validateForm(login, password, fio, phoneNumber, email)) return;

    const data = { login, password, fio, phoneNumber, email };

    const apiUrl = 'http://127.0.0.1:9001/registration';

    fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
      .then(response => response.json())
      .then(result => {
        console.log(result);
        alert(result.message || JSON.stringify(result)); // Сообщение при успешном выполнении
      })
      .catch(err => {
        console.error(err);
        alert('Ошибка сети или сервера');
      });
  }

function validateForm(login, password, fio, phoneNumber, email) {
  let valid = true;

  if (!/^[a-zA-Z]+$/.test(login)) {
    alert('Логин должен содержать только латинские буквы.');
    valid = false;
  }

  if (typeof password !== 'string' || password.length < 6) {
    alert('Пароль должен быть минимум 6 символов длиной.');
    valid = false;
  }

  // Разрешаем кириллицу, пробелы и точки (инициалы), а также дефис
  if (!/^[А-ЯЁа-яё.\- ]+$/.test(fio.trim())) {
    alert('ФИО должно содержать только кириллические буквы, пробелы, точки и дефисы.');
    valid = false;
  }

  // Обновленное регулярное выражение для телефонного номера
  if (!/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/.test(phoneNumber)) {
    alert('Телефон должен быть формата +7 (XXX) XXX-XX-XX');
    valid = false;
  }

  if (!email || !email.includes('@')) {
    alert('Электронная почта должна быть валидной.');
    valid = false;
  }

  return valid;
}

  return (
    <div className="Reg">
      <section>
        <form onSubmit={handleRegister}>
          <h1>Регистрация</h1>

          <label htmlFor="login">Логин</label><br />
          <input id="login" type="text" value={login} onChange={e => setLogin(e.target.value)} required /><br /><br />

          <label htmlFor="password">Пароль</label><br />
          <input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} minLength={6} required /><br /><br />

          <label htmlFor="fio">ФИО</label><br />
          <input
            id="fio"
            type="text"
            value={fio}
            onChange={e => setFio(e.target.value)}
            placeholder="Иванов И.И. или Иванов Иван Иванович"
            required
          /><br /><br />

          <label htmlFor="phone">Телефон</label><br />
          <input
            id="phone"
            type="text"
            value={phoneNumber}
            onChange={e => setPhoneNumber(e.target.value)}
            pattern="^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$"
            title="Телефон должен быть формата +7 (XXX) XXX-XX-XX"
            required
          /><br /><br />

          <label htmlFor="email">Email</label><br />
          <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required /><br /><br />

          <button type="submit">Зарегистрироваться</button>
          <p>{message}</p>
        </form>
      </section>
    </div>
  );
}

export default Reg;