import React from 'react';
import './Nav.css';

function Nav({ setPage }) {

  function changePage() {
    setPage('Main');
  }

  function changePageReg() {
    setPage('Reg');
  }

  function changePageLog() {
    setPage('Log');
  }

  function changePageMess() {
    setPage('Mess');
  }

  function changePageAdmin() {
    setPage('Admin');
  }

  
  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('userStatus'); // 📌 Очищаем статус пользователя
    setPage('Log');
  }

  // Проверяем наличие токена в localStorage
  const token = localStorage.getItem('token');
  const tokenExists = Boolean(token);

  // 📌 Читаем статус пользователя из localStorage
  const userStatus = localStorage.getItem('userStatus') || '';

 

  return (
    <div className="Nav">
      <ul>
        <li onClick={changePage}>Главная</li>
        
        {!tokenExists ? (
          <>   
            <li onClick={changePageReg}>Регистрация</li>
            <li onClick={changePageLog}>Авторизация</li>
          </>
        ) : (
          <>
            {/* Если статус пользователя - 2, выводим ссылку на админ-страницу */}
            {userStatus === '2' ? (
              <li onClick={changePageAdmin}>Админ</li>
            ) : (
              <li onClick={changePageMess}>заказ</li>
            )}
            
            <li onClick={handleLogout}>Выход</li>
          </>
        )}
      </ul>
    </div>
  );
}

export default Nav;

