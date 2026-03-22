import React, { useState } from 'react';
import './App.css';

// Исходные данные со счетчиком лайков и описанием
const initialTrips = [
  { 
    id: 1, 
    title: "Тропический рай", 
    country: "Мальдивы", 
    img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80",
    description: "Белоснежные пляжи, кристально чистая вода и бунгало прямо над океаном. Идеальное место для релаксации и дайвинга.",
    likes: 15
  },
  { 
    id: 2, 
    title: "Огни Токио", 
    country: "Япония", 
    img: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80",
    description: "Невероятный мегаполис, где древние храмы соседствуют с неоновыми небоскребами и передовыми технологиями.",
    likes: 42
  }
];

function App() {
  const [trips, setTrips] = useState(initialTrips); // Состояние всех карточек
  const [search, setSearch] = useState("");
  const [likedTrips, setLikedTrips] = useState([]); // ID карточек, которые лайкнул ТЫ
  const [expandedCards, setExpandedCards] = useState([]); // ID раскрытых карточек
  
  // Состояние для формы добавления
  const [newTrip, setNewTrip] = useState({ title: '', country: '', img: '', description: '' });

  // Логика лайков (меняет цвет сердечка и увеличивает счетчик)
  const handleLike = (id) => {
    const isLiked = likedTrips.includes(id);
    
    // Добавляем или убираем лайк пользователя
    setLikedTrips(isLiked ? likedTrips.filter(tripId => tripId !== id) : [...likedTrips, id]);
    
    // Изменяем счетчик в самой карточке
    setTrips(trips.map(trip => {
      if (trip.id === id) {
        return { ...trip, likes: isLiked ? trip.likes - 1 : trip.likes + 1 };
      }
      return trip;
    }));
  };

  // Логика кнопки "Подробнее"
  const toggleDetails = (id) => {
    if (expandedCards.includes(id)) {
      setExpandedCards(expandedCards.filter(cardId => cardId !== id));
    } else {
      setExpandedCards([...expandedCards, id]);
    }
  };

  // Обработка добавления новой карточки
  const handleAddTrip = (e) => {
    e.preventDefault(); // Останавливаем перезагрузку страницы
    if (!newTrip.title || !newTrip.country) return; // Простейшая проверка

    const tripToAdd = {
      id: Date.now(), // Уникальный ID
      ...newTrip,
      likes: 0,
      img: newTrip.img || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80' // Картинка по умолчанию
    };

    setTrips([tripToAdd, ...trips]); // Добавляем в начало списка
    setNewTrip({ title: '', country: '', img: '', description: '' }); // Очищаем форму
  };

  // Логика поиска
  const filteredTrips = trips.filter(trip =>
    trip.country.toLowerCase().includes(search.toLowerCase()) ||
    trip.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <header>
        <h1>Каталог путешествий</h1>
        <p className="subtitle">Открой для себя мир с нашей компанией</p>
      </header>
      
      {/* ФОРМА ДОБАВЛЕНИЯ ПУТЕШЕСТВИЯ */}
      <form className="add-form" onSubmit={handleAddTrip}>
        <h2>Добавить новое путешествие</h2>
        <div className="form-inputs">
          <input 
            type="text" placeholder="Название (напр. Горное эхо)" value={newTrip.title} required
            onChange={(e) => setNewTrip({...newTrip, title: e.target.value})}
          />
          <input 
            type="text" placeholder="Страна" value={newTrip.country} required
            onChange={(e) => setNewTrip({...newTrip, country: e.target.value})}
          />
          <input 
            type="text" placeholder="Ссылка на картинку (URL)" value={newTrip.img}
            onChange={(e) => setNewTrip({...newTrip, img: e.target.value})}
          />
        </div>
        <textarea 
          placeholder="Краткое описание" value={newTrip.description} required
          onChange={(e) => setNewTrip({...newTrip, description: e.target.value})}
        />
        <button type="submit" className="submit-btn">Добавить в каталог</button>
      </form>

      {/* ПОИСК */}
      <div className="search-container">
        <input 
          type="text" 
          className="search-box"
          placeholder="Поиск по странам или названиям..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* КАРТОЧКИ */}
      <div className="grid">
        {filteredTrips.length > 0 ? (
          filteredTrips.map(trip => (
            <div key={trip.id} className="card">
              <div className="card-img-wrapper">
                <span className="card-tag">{trip.country}</span>
                <img src={trip.img} alt={trip.title} className="card-img" />
              </div>
              
              <div className="card-content">
                <h3>{trip.title}</h3>
                
                {/* Раскрывающееся описание */}
                {expandedCards.includes(trip.id) && (
                  <p className="description">{trip.description}</p>
                )}

                <div className="card-footer">
                  <button 
                    className={`like-btn ${likedTrips.includes(trip.id) ? 'active' : ''}`}
                    onClick={() => handleLike(trip.id)}
                  >
                    {likedTrips.includes(trip.id) ? '❤️' : '🤍'} 
                    <span className="like-count">{trip.likes}</span>
                  </button>
                  <button className="details-link" onClick={() => toggleDetails(trip.id)}>
                    {expandedCards.includes(trip.id) ? 'Скрыть ↑' : 'Подробнее ↓'}
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div style={{ textAlign: 'center', gridColumn: '1/-1', padding: '50px', color: '#888' }}>
            <h2>Ничего не нашли... ✈️</h2>
            <p>Попробуйте изменить запрос</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;