document.addEventListener('DOMContentLoaded', () => {
  const timeframeButtons = document.querySelectorAll('.nav__button');
  let currentData = [];
  let activeTimeframe = 'weekly'; // 'weekly' - активний за замовчуванням

  /**
   * Отримує дані з data.json
   */
  async function fetchData() {
    try {
      const response = await fetch('data.json');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      currentData = await response.json();
      // Оновлюємо картки з даними за замовчуванням (weekly)
      updateCards(activeTimeframe);
    } catch (error) {
      console.error('Could not fetch data:', error);
    }
  }

  /**
   * Налаштовує обробники подій для кнопок timeframe
   */
  function setupButtons() {
    timeframeButtons.forEach(button => {
      button.addEventListener('click', () => {
        const selectedTimeframe = button.dataset.timeframe;
        
        // Якщо натиснули на вже активну кнопку, нічого не робимо
        if (selectedTimeframe === activeTimeframe) {
          return;
        }

        // Оновлюємо активний стан
        activeTimeframe = selectedTimeframe;

        // Оновлюємо клас 'active' на кнопках
        timeframeButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        // Оновлюємо картки з новими даними
        updateCards(activeTimeframe);
      });
    });
  }

  /**
   * Оновлює всі картки активностей на основі обраного timeframe
   * @param {string} timeframe - 'daily' або 'weekly'
   */
  function updateCards(timeframe) {
    currentData.forEach(activity => {
      // Конвертує 'Self Care' в 'self-care' для ID
      const activityId = activity.title.toLowerCase().replace(' ', '-');
      const activityData = activity.timeframes[timeframe];

      if (!activityData) return; // Пропускаємо, якщо дані відсутні

      const currentEl = document.getElementById(`${activityId}-current`);
      const previousEl = document.getElementById(`${activityId}-previous`);

      if (currentEl && previousEl) {
        // Оновлюємо текст
        currentEl.textContent = `${activityData.current}hr${activityData.current !== 1 ? 's' : ''}`;
        previousEl.textContent = `${getPreviousText(timeframe)} - ${activityData.previous}hr${activityData.previous !== 1 ? 's' : ''}`;
      }
    });
  }

  /**
   * Повертає правильний текст для попереднього періоду
   * @param {string} timeframe - 'daily' або 'weekly'
   * @returns {string} - 'Yesterday' або 'Last Week'
   */
  function getPreviousText(timeframe) {
    switch (timeframe) {
      case 'daily':
        return 'Yesterday';
      case 'weekly':
        return 'Last Week';
      default:
        return '';
    }
  }

  // Запускаємо
  fetchData();
  setupButtons();
});