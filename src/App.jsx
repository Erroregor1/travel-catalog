import React, { useState } from 'react';
import './App.css'; // Создай этот файл для базовых стилей, если нужно

// --- Компонент карточки путешествия ---
const TripCard = ({ trip, onLike }) => {
  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px 0', borderRadius: '8px' }}>
      <h3>{trip.title}</h3>
      <p><strong>Страна:</strong> {trip.country}</p>
      <p>{trip.description}</p>
      <button onClick={() => onLike(trip.id)}>
        ❤️ Нравится ({trip.likes})
      </button>
    </div>
  );
};

// --- Компонент формы добавления ---
const AddTripForm = ({ onAdd }) => {
  const [country, setCountry] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!country.trim() || !title.trim() || !description.trim()) return;
    
    onAdd({ country, title, description });
    
    // Очищаем форму после добавления
    setCountry('');
    setTitle('');
    setDescription('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px', padding: '15px', background: '#f9f9f9' }}>
      <h3>Добавить новое путешествие</h3>
      <div>
        <input placeholder="Страна" value={country} onChange={e => setCountry(e.target.value)} required />
      </div>
      <div style={{ margin: '10px 0' }}>
        <input placeholder="Название" value={title} onChange={e => setTitle(e.target.value)} required />
      </div>
      <div>
        <textarea placeholder="Краткое описание" value={description} onChange={e => setDescription(e.target.value)} required />
      </div>
      <button type="submit" style={{ marginTop: '10px' }}>Добавить</button>
    </form>
  );
};

// --- Главный компонент App ---
export default function App() {
  // Исходные данные для наглядности
  const [trips, setTrips] = useState([
    { id: 1, country: 'Италия', title: 'Римские каникулы', description: 'Незабываемая поездка в вечный город.', likes: 5 },
    { id: 2, country: 'Франция', title: 'Огни Парижа', description: 'Выходные у Эйфелевой башни.', likes: 12 },
  ]);
  
  const [filterQuery, setFilterQuery] = useState('');

  // Функция добавления нового путешествия
  const handleAddTrip = (newTripData) => {
    const newTrip = {
      ...newTripData,
      id: Date.now(), // Генерируем простой уникальный ID
      likes: 0
    };
    setTrips([...trips, newTrip]);
  };

  // Функция обработки лайков
  const handleLike = (id) => {
    setTrips(trips.map(trip => 
      trip.id === id ? { ...trip, likes: trip.likes + 1 } : trip
    ));
  };

  // Фильтрация списка по стране (без учета регистра)
  const filteredTrips = trips.filter(trip => 
    trip.country.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1>Каталог путешествий ✈️</h1>

      <AddTripForm onAdd={handleAddTrip} />

      <div style={{ marginBottom: '20px' }}>
        <label><strong>Фильтр по стране: </strong></label>
        <input 
          type="text" 
          placeholder="Введите страну..." 
          value={filterQuery} 
          onChange={(e) => setFilterQuery(e.target.value)} 
        />
      </div>

      <div>
        <h2>Список путешествий:</h2>
        {filteredTrips.length > 0 ? (
          filteredTrips.map(trip => (
            <TripCard key={trip.id} trip={trip} onLike={handleLike} />
          ))
        ) : (
          <p>Путешествия не найдены.</p>
        )}
      </div>
    </div>
  );
}