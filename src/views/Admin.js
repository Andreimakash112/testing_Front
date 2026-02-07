import React, { useState, useEffect } from 'react';
import './Admin.css';

function Admin() {
    const [users, setUsers] = useState([]);
    const [statements, setStatements] = useState([]);

    // Получаем пользователей
    useEffect(() => {
        fetch('/admin/users')
            .then(response => {
                if (!response.ok) throw new Error(`Ошибка при получении пользователей: ${response.statusText}`);
                return response.json();
            })
            .then(data => {
                console.log('Пользователи получены:', data); // 📌 Логирование данных
                setUsers(data);
            })
            .catch(err => {
                console.error('Ошибка при получении пользователей:', err);
                if (err instanceof SyntaxError) {
                    console.error('Сервер возвращает неверный формат данных:', err.message);
                }
            });
    }, []);

    // Получаем заявления
    useEffect(() => {
        fetch('/admin/statements')
            .then(response => {
                if (!response.ok) throw new Error(`Ошибка при получении заявлений: ${response.statusText}`);
                return response.json();
            })
            .then(data => {
                console.log('Заявления получены:', data); // 📌 Логирование данных
                setStatements(data);
            })
            .catch(err => {
                console.error('Ошибка при получении заявлений:', err);
                if (err instanceof SyntaxError) {
                    console.error('Сервер возвращает неверный формат данных:', err.message);
                }
            });
    }, []);

    return (
        <div className="Admin">
            <h1>Административная панель</h1>

            <h2>Пользователи</h2>
            <table cellPadding="5" cellSpacing="0" border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>ФИО</th>
                        <th>Логин</th>
                        <th>E-mail</th>
                        <th>Статус</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user => (
                        <tr key={user._id}>
                            <td>{user._id}</td>
                            <td>{user.fio}</td>
                            <td>{user.login}</td>
                            <td>{user.email}</td>
                            <td>{user.userStatus === '1' ? 'Пользователь' : 'Администратор'}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <h2>Заявления</h2>
            <table cellPadding="5" cellSpacing="0" border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Тип</th>
                        <th>Машина</th>
                        <th>Описание</th>
                        <th>Дата</th>
                        <th>Статус</th>
                    </tr>
                </thead>
                <tbody>
                    {statements.map(statement => (
                        <tr key={statement._id}>
                            <td>{statement._id}</td>
                            <td>{statement.type}</td>
                            <td>{statement.carNumber}</td>
                            <td>{statement.text}</td>
                            <td>{new Date(statement.createdAt).toLocaleDateString()}</td>
                            <td>{statement.approved ? 'Одобрено' : 'Рассматривается'}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Admin;