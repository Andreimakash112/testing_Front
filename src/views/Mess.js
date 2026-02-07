import React, { useState, useEffect } from 'react';
import Select from 'react-select';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import './Mess.css';

const Mess = () => {
  const [region, setRegion] = useState(null);
  const [type, setType] = useState(null);

  const [statementText, setStatementText] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [statements, setStatements] = useState([]);
  const [loading, setLoading] = useState(false);

  const regions = [
    { value: 'Москва', label: 'Москва' },
    { value: 'Санкт-Петербург', label: 'Санкт-Петербург' }
  ];
  const types = ['заказ услуг по мойке '];

  // Поддерживаем как русский, так и английский алфавит
 

  const handleSubmit = async e => {
    e.preventDefault();
    if (!region || !type  || !statementText || !selectedDate) {
        return alert('Заполните все обязательные поля!');
    }

   
    try {
      const response = await fetch('http://localhost:9001/api/addStatement', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}` // защита с токеном
        },
        body: JSON.stringify({
          region: region.value, // Используем свойство value
          type: type.value,     // Используем свойство value
          
          statementText,
          date: selectedDate.toISOString()
        }),
      });

      const data = await response.json();
      alert(data.message);
      fetchStatements();
    } catch (error) {
      console.error('Ошибка отправки заявления:', error);
      alert('Что-то пошло не так.');
    } finally {
      setLoading(false);
    }
  };

  // Автозагрузка заявлений при рендеринге страницы
  useEffect(() => {
    fetchStatements();
  }, []);

  const fetchStatements = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return; // Нет токена — не грузим

      const response = await fetch('http://localhost:9001/api/getStatements', {
        headers: {
          Authorization: `Bearer ${token}` // защита с токеном
        }
      });

      const data = await response.json();
      setStatements(data.statements);
    } catch (error) {
      console.error('Ошибка загрузки заявлений:', error);
    }
  };

  return (
    <div className='Mess'>
      <h2>подачи заявки</h2>
      <form onSubmit={handleSubmit}>
        <Select options={regions} onChange={opt => setRegion(opt)} />
        <Select options={types.map(t => ({ value: t, label: t }))} onChange={opt => setType(opt)} />
       
        <textarea
          rows="4"
          cols="50"
          value={statementText}
          onChange={e => setStatementText(e.target.value)}
          placeholder="заказ услуг:"
        ></textarea>
        <DatePicker selected={selectedDate} onChange={date => setSelectedDate(date)} />
        <button disabled={loading}>{loading ? 'Отправляю...' : 'Отправить'}</button>
      </form>
      <hr/>
      <h2>Список моих заявок:</h2>
      {statements.length === 0 && !loading && <p>Нет заявок.</p>}
      {statements.map(statement => (
        <div key={statement._id}>
          <strong>{statement.type}:</strong> {statement.text}<br/>
          <em>Регион:</em> {statement.region}, <em>От:</em> {new Date(statement.date).toLocaleDateString()}<br/>
          <span style={{ color: statement.approved ? 'green' : 'red' }}>
            {statement.approved ? 'принято к исполнению' : 'На рассмотрении'}
          </span><br/><br/>
        </div>
      ))}
    </div>
  );
};

export default Mess;