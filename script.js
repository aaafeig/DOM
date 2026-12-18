document.addEventListener('DOMContentLoaded', function() {
    // Задание 1
    const taskTitle = document.querySelector('.task-title');
    const hideShowBtn = document.querySelector('.hide-show-btn');
    
    hideShowBtn.addEventListener('click', function() {
        if (taskTitle.classList.contains('hidden')) {
            taskTitle.classList.remove('hidden');
            hideShowBtn.textContent = 'Скрыть';
        } else {
            taskTitle.classList.add('hidden');
            hideShowBtn.textContent = 'Показать';
        }
    });

    // Задание 2
    const colorText = document.querySelector('.color-text');
    const colorChangeBtn = document.querySelector('.color-change-btn');
    
    colorChangeBtn.addEventListener('click', function() {
        colorText.classList.toggle('blue-text');
    });

    // Задание 3
    const dynamicText = document.querySelector('.dynamic-text');
    const textChangeBtn = document.querySelector('.text-change-btn');
    
    textChangeBtn.addEventListener('click', function() {
        if (dynamicText.textContent === 'Оригинальный текст заголовка') {
            dynamicText.textContent = 'Привет, мир!';
        } else {
            dynamicText.textContent = 'Оригинальный текст заголовка';
        }
    });

    // Задание 4
    const changeAllBtn = document.querySelector('.change-all-btn');
    
    changeAllBtn.addEventListener('click', function() {
        const descriptionElements = document.querySelectorAll('.description');
        
        descriptionElements.forEach(function(element) {
            element.textContent = 'Измененный текст';
        });
    });

    // Задание 5
    const changeDescriptionBtn = document.querySelector('.change-description-btn');
    
    changeDescriptionBtn.addEventListener('click', function() {
        const descriptionElements = document.querySelectorAll('#task5 .description');
        
        descriptionElements.forEach(function(element) {
            element.textContent = 'Новый текст';
        });
    });

    // Задание 6
    const addElementBtn = document.querySelector('.add-element-btn');
    const elementsContainer = document.querySelector('.elements-container');
    
    addElementBtn.addEventListener('click', function() {
        const newParagraph = document.createElement('p');
        newParagraph.textContent = 'Новый абзац';
        elementsContainer.appendChild(newParagraph);
    });

    // Задание 7
    const removeElementBtn = document.querySelector('.remove-element-btn');
    
    removeElementBtn.addEventListener('click', function() {
        const firstDescriptionElement = document.querySelector('#task7 .description');
        
        if (firstDescriptionElement) {
            firstDescriptionElement.remove();
        }
    });
});