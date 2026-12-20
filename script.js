// Массив цитат
const quotes = [
  "Тише едешь — дальше будешь.",
  "Лучше поздно, чем никогда.",
  "Терпение и труд всё перетрут.",
  "Не откладывай на завтра то, что можно сделать сегодня.",
  "Глаза боятся, а руки делают."
];

// Находим элементы на странице
const quoteElement = document.getElementById("quote");
const button = document.getElementById("new-quote-btn");

// Индекс цитаты, которая показана сейчас
let currentIndex = 0;

// Показываем цитату по номеру
function showQuote(index) {
  currentIndex = index;
  quoteElement.textContent = quotes[index];
}

// Выбираем случайную цитату (не такую же, как текущая)
function showRandomQuote() {
  let newIndex = Math.floor(Math.random() * quotes.length);

  while (newIndex === currentIndex) {
    newIndex = Math.floor(Math.random() * quotes.length);
  }

  showQuote(newIndex);
}

// При загрузке страницы — первая цитата
showQuote(0);

// По клику — случайная цитата
button.addEventListener("click", showRandomQuote);
