const CITIES = {
    "Івано-Франківська область": ["Івано-Франківськ","Калуш","Коломия"],
    "Львівська область": ["Львів","Дрогобич","Стрий"],
    "Київська область": ["Київ","Біла Церква","Бровари","Ірпінь"],
    "Одеська область": ["Одеса"],
    "Харківська область": ["Харків"],
    "Дніпропетровська область": ["Дніпро","Кривий Ріг"],
    "Запорізька область": ["Запоріжжя"],
    "Волинська область": ["Луцьк"],
    "Рівненська область": ["Рівне"],
    "Тернопільська область": ["Тернопіль"],
    "Закарпатська область": ["Ужгород"],
    "Чернівецька область": ["Чернівці"],
    "Вінницька область": ["Вінниця"],
    "Житомирська область": ["Житомир"],
    "Черкаська область": ["Черкаси"],
    "Кіровоградська область": ["Кропивницький"],
    "Полтавська область": ["Полтава"],
    "Сумська область": ["Суми"],
    "Чернігівська область": ["Чернігів"],
    "Миколаївська область": ["Миколаїв"],
    "Херсонська область": ["Херсон"],
    "Хмельницька область": ["Хмельницький"],
    "Донецька область": ["Краматорськ"],
    "Луганська область": ["Сєвєродонецьк"],
    "м. Київ": ["Київ"]
};

const input = document.getElementById("cityInput");
const suggestions = document.getElementById("suggestions");
let selectedCity = null;

input.addEventListener("input", () => {
    const val = input.value.toLowerCase();
    suggestions.innerHTML = "";
    if(val) {
        Object.entries(CITIES).forEach(([region, cities]) => {
            cities.filter(city => city.toLowerCase().includes(val))
                  .forEach(city => {
                      const li = document.createElement("li");
                      li.textContent = city;
                      li.onclick = () => {
                          input.value = city;
                          selectedCity = city;
                          suggestions.innerHTML = "";
                      };
                      suggestions.appendChild(li);
                  });
        });
    }
});

document.getElementById("subscribeBtn").addEventListener("click", () => {
    if(selectedCity) {
        Telegram.WebApp.sendData(JSON.stringify({city: selectedCity}));
        alert(`Ви підписані на тривоги для ${selectedCity}`);
    } else {
        alert("Оберіть місто!");
    }
});