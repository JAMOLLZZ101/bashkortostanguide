const sidebar = document.getElementById('sidebar');
const toggleBtn = document.getElementById('sidebar-toggle');

toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    // Теперь только меняем текст, физику перемещения делает один класс .open
    toggleBtn.innerText = sidebar.classList.contains('open') ? '◀ Скрыть' : 'Разделы';
});
// 2. ПЕРЕКЛЮЧЕНИЕ СТИЛИЗИРОВАННЫХ СТРАНИЦ ГОРОДОВ
const cityButtons = document.querySelectorAll('.city-btn');
const pageViews = document.querySelectorAll('.page-view');

// Функция управления загрузкой карт (держит активной только одну карту)
function updateMapForPage(activePage) {
    // Выгружаем карты со всех остальных страниц, чтобы освободить WebGL
    pageViews.forEach(page => {
        if (page !== activePage) {
            const iframe = page.querySelector('iframe');
            if (iframe && iframe.hasAttribute('src')) {
                iframe.removeAttribute('src');
            }
        }
    });

    // Загружаем карту только для открытой страницы
    if (activePage) {
        const activeIframe = activePage.querySelector('iframe');
        if (activeIframe && activeIframe.dataset.src && !activeIframe.getAttribute('src')) {
            activeIframe.src = activeIframe.dataset.src;
        }
    }
}

cityButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Убираем активный класс у кнопок
        cityButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Переключаем экраны с анимацией затухания/проявления
        const targetPageId = btn.getAttribute('data-target');
        
        pageViews.forEach(page => {
            page.classList.remove('active');
            if (page.id === targetPageId) {
                // Небольшой таймаут, чтобы анимация сработала корректно
                setTimeout(() => {
                    page.classList.add('active');
                    updateMapForPage(page); // Подгружаем карту уже после появления блока
                }, 50);
            }
        });

        // Закрываем меню после выбора города (для удобства)
        sidebar.classList.remove('open');
        toggleBtn.innerText = 'Разделы';
    });
});

// Загружаем карту для города, который открыт по умолчанию при старте сайта
const initialPage = document.querySelector('.page-view.active');
if (initialPage) {
    updateMapForPage(initialPage);
}

document.querySelectorAll('.category-header').forEach((header) => {
    header.addEventListener('click', () => {
        const group = header.closest('.category-group');
        const page = header.closest('.page-view') || document;
        const wasOpen = group.classList.contains('expanded');

        // Закрываем другие категории только в текущем городе
        page.querySelectorAll('.category-group').forEach((el) => {
            el.classList.remove('expanded');
        });

        if (!wasOpen) {
            group.classList.add('expanded');
        }
    });
});


// 3. ПЛАВНОЕ РАЗВОРАЧИВАНИЕ СПИСКА (АККОРДЕОН)
const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const currentItem = header.parentElement;
        
        // Опционально: закрывать другие открытые элементы при открытии нового
        document.querySelectorAll('.accordion-item').forEach(item => {
            if (item !== currentItem) item.classList.remove('expanded');
        });

        // Переключаем состояние текущего элемента
        currentItem.classList.toggle('expanded');
    });
});

