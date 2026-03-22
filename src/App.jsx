import React, { useState } from 'react';
import './App.css';

// Данные для каталога (можно дополнять)
const initialTrips = [
  { 
    id: 1, 
    title: "Тропический рай", 
    country: "Мальдивы", 
    img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80" 
  },
  { 
    id: 2, 
    title: "Огни Токио", 
    country: "Япония", 
    img: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80" 
  },
  { 
    id: 3, 
    title: "Величие Альп", 
    country: "Швейцария", 
    img: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80" 
  },
  { 
    id: 4, 
    title: "Тайны Рима", 
    country: "Италия", 
    img: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80" 
  },
  { 
    id: 5, 
    title: "Золотые пески", 
    country: "Египет", 
    img: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=800&q=80" 
  },
  { 
    id: 6, 
    title: "Северное сияние", 
    country: "Исландия", 
    img: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=800&q=80" 
  }
];

function App() {
  const [search, setSearch] = useState("");
  const [likedTrips, setLikedTrips] = useState([]);

  // Функция переключения лайка
  const handleLike = (id) => {
    if (likedTrips.includes(id)) {
      setLikedTrips(likedTrips.filter(tripId => tripId !== id));
    } else {
      setLikedTrips([...likedTrips, id]);
    }
  };

  // Логика поиска
  const filteredTrips = initialTrips.filter(trip =>
    trip.country.toLowerCase().includes(search.toLowerCase()) ||
    trip.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <header>
        <h1>Travel Catalog</h1>
        <p className="subtitle">Открой для себя мир с ИУК2-42Б</p>
      </header>
      
      <div className="search-container">
        <input 
          type="text" 
          className="search-box"
          placeholder="Поиск по странам или названиям..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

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
                <div className="card-footer">
                  <button 
                    className={`like-btn ${likedTrips.includes(trip.id) ? 'active' : ''}`}
                    onClick={() => handleLike(trip.id)}
                  >
                    {likedTrips.includes(trip.id) ? '❤️' : '🤍'}
                  </button>
                  <a href="#" className="details-link" onClick={(e) => e.preventDefault()}>
                    Подробнее →
                  </a>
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