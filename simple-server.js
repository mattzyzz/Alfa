const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 8080;

const server = http.createServer((req, res) => {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Альфа-Будущее - Демо</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
        }
        
        .container {
            max-width: 1200px;
            padding: 40px 20px;
            text-align: center;
        }
        
        .header {
            margin-bottom: 60px;
        }
        
        .logo {
            font-size: 3rem;
            font-weight: bold;
            margin-bottom: 20px;
            background: linear-gradient(45deg, #FFD700, #FFA500);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        
        .subtitle {
            font-size: 1.2rem;
            opacity: 0.9;
            margin-bottom: 40px;
        }
        
        .modules {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 30px;
            margin-bottom: 60px;
        }
        
        .module {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(10px);
            border-radius: 20px;
            padding: 30px;
            border: 1px solid rgba(255, 255, 255, 0.2);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .module:hover {
            transform: translateY(-5px);
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
        }
        
        .module-icon {
            font-size: 3rem;
            margin-bottom: 20px;
        }
        
        .module-title {
            font-size: 1.5rem;
            font-weight: bold;
            margin-bottom: 15px;
        }
        
        .module-description {
            opacity: 0.8;
            line-height: 1.6;
            margin-bottom: 20px;
        }
        
        .module-features {
            list-style: none;
            text-align: left;
        }
        
        .module-features li {
            padding: 5px 0;
            opacity: 0.7;
        }
        
        .module-features li:before {
            content: "✓ ";
            color: #4CAF50;
            font-weight: bold;
        }
        
        .ai { border-left: 4px solid #000; }
        .grid { border-left: 4px solid #9ACD32; }
        .youth-pass { border-left: 4px solid #7B1FA2; }
        .coin { border-left: 4px solid #FFD700; }
        
        .tech-stack {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(10px);
            border-radius: 15px;
            padding: 30px;
            margin-top: 40px;
        }
        
        .tech-title {
            font-size: 1.5rem;
            margin-bottom: 20px;
        }
        
        .tech-list {
            display: flex;
            flex-wrap: wrap;
            gap: 15px;
            justify-content: center;
        }
        
        .tech-item {
            background: rgba(255, 255, 255, 0.2);
            padding: 8px 16px;
            border-radius: 20px;
            font-size: 0.9rem;
        }
        
        .status {
            margin-top: 40px;
            padding: 20px;
            background: rgba(76, 175, 80, 0.2);
            border-radius: 10px;
            border: 1px solid rgba(76, 175, 80, 0.3);
        }
        
        .status-title {
            font-size: 1.2rem;
            margin-bottom: 10px;
            color: #4CAF50;
        }
        
        @media (max-width: 768px) {
            .logo {
                font-size: 2rem;
            }
            
            .modules {
                grid-template-columns: 1fr;
            }
            
            .tech-list {
                flex-direction: column;
                align-items: center;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="logo">Альфа-Будущее</div>
            <div class="subtitle">
                Единая экосистема банкинга нового поколения для молодёжи (14–22 лет)
            </div>
        </div>
        
        <div class="modules">
            <div class="module ai">
                <div class="module-icon">🧠</div>
                <div class="module-title">Alfa AI</div>
                <div class="module-description">
                    ИИ-ассистент — персональный проводник по саморазвитию и карьере
                </div>
                <ul class="module-features">
                    <li>Чат-интерфейс с быстрыми ответами</li>
                    <li>Методология «Альфа-образование»</li>
                    <li>Система целей и привычек</li>
                    <li>Аналитика и отчёты</li>
                </ul>
            </div>
            
            <div class="module grid">
                <div class="module-icon">🎮</div>
                <div class="module-title">Alfa Grid</div>
                <div class="module-description">
                    Геймифицированная экосистема сообщества с активностями и челленджами
                </div>
                <ul class="module-features">
                    <li>Лента событий и активностей</li>
                    <li>Интерактивные челленджи</li>
                    <li>Командная доска</li>
                    <li>Система рейтингов</li>
                </ul>
            </div>
            
            <div class="module youth-pass">
                <div class="module-icon">🎓</div>
                <div class="module-title">Alfa Youth Pass</div>
                <div class="module-description">
                    Единый цифровой кабинет для сбора профиля молодёжи
                </div>
                <ul class="module-features">
                    <li>Цифровой ID с QR-кодом</li>
                    <li>Портфолио достижений</li>
                    <li>Планировщик карьеры</li>
                    <li>Привилегии и скидки</li>
                </ul>
            </div>
            
            <div class="module coin">
                <div class="module-icon">🪙</div>
                <div class="module-title">Alfa Coin</div>
                <div class="module-description">
                    Внутренняя валюта и система вознаграждений для мотивации
                </div>
                <ul class="module-features">
                    <li>Начисление за активности</li>
                    <li>Рейтинг TOP-100 Club</li>
                    <li>Каталог призов</li>
                    <li>Привилегии в экосистеме</li>
                </ul>
            </div>
        </div>
        
        <div class="tech-stack">
            <div class="tech-title">Технологический стек</div>
            <div class="tech-list">
                <div class="tech-item">React Native</div>
                <div class="tech-item">TypeScript</div>
                <div class="tech-item">Redux Toolkit</div>
                <div class="tech-item">React Navigation</div>
                <div class="tech-item">Expo</div>
                <div class="tech-item">Custom UI Components</div>
            </div>
        </div>
        
        <div class="status">
            <div class="status-title">✅ Статус проекта</div>
            <div>
                Базовая архитектура и UI компоненты созданы. Приложение готово к разработке бэкенд интеграции и дополнительных функций.
            </div>
        </div>
    </div>
</body>
</html>
    `);
  } else if (req.url === '/api/user') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      id: '1',
      name: 'Анна Иванова',
      email: 'anna@example.com',
      age: 19,
      alfaCoinBalance: 1250,
      isTop100: true,
      registrationDate: new Date('2024-01-15')
    }));
  } else if (req.url === '/api/activities') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify([
      {
        id: '1',
        title: 'Финансовая грамотность: Основы',
        description: 'Изучи основы управления личными финансами и инвестирования',
        type: 'quiz',
        difficulty: 'easy',
        duration: 15,
        participants: 234,
        alfaCoinReward: 25,
        status: 'active'
      },
      {
        id: '2',
        title: 'Дизайн-мышление: Воркшоп',
        description: 'Практический воркшоп по методологии дизайн-мышления',
        type: 'workshop',
        difficulty: 'medium',
        duration: 120,
        participants: 45,
        alfaCoinReward: 100,
        status: 'upcoming'
      }
    ]));
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});

server.listen(port, '0.0.0.0', () => {
  console.log(`🚀 Альфа-Будущее демо сервер запущен на http://localhost:${port}`);
  console.log(`📱 Приложение доступно по адресу: https://work-1-ijmnzzhbnzpojtnl.prod-runtime.all-hands.dev`);
});

// Keep the process alive
process.on('SIGTERM', () => {
  console.log('Получен сигнал SIGTERM, завершение работы...');
  server.close(() => {
    console.log('Сервер остановлен');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('Получен сигнал SIGINT, завершение работы...');
  server.close(() => {
    console.log('Сервер остановлен');
    process.exit(0);
  });
});