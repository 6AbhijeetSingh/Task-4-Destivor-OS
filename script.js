/* =========================================
   DESTIVOR OS: Core System Architecture V4.0
========================================= */

// =========================================
// MODULE 1: LOCAL STORAGE TASK MANAGER
// =========================================
const protocolForm = document.getElementById('protocol-form');
const emailInput = document.getElementById('agent-email');
const taskInput = document.getElementById('task-name');
const taskList = document.getElementById('task-list');

// Array to hold tasks in memory
let tasksArray = [];

// Initialize Local Storage on Command Grid load
if (taskList) {
    loadTasks();

    protocolForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const emailValue = emailInput.value.trim();
        const taskValue = taskInput.value.trim();
        
        if (emailValue !== "" && taskValue !== "") {
            const newTask = {
                id: Date.now(), // Unique ID
                email: emailValue,
                task: taskValue
            };
            
            tasksArray.push(newTask);
            saveTasks(); // Save to browser storage
            renderTasks(); // Update UI
            
            emailInput.value = "";
            taskInput.value = "";
        }
    });
}

function saveTasks() {
    localStorage.setItem('destivorTasks', JSON.stringify(tasksArray));
}

function loadTasks() {
    const storedTasks = localStorage.getItem('destivorTasks');
    if (storedTasks) {
        tasksArray = JSON.parse(storedTasks);
    } else {
        // Default task if memory is empty
        tasksArray = [{ id: 1, email: "system@destivor.os", task: "System Boot Sequence Verified" }];
    }
    renderTasks();
}

function renderTasks() {
    taskList.innerHTML = ""; // Clear list
    
    tasksArray.forEach(taskObj => {
        const li = document.createElement('li');
        li.className = 'task-item';
        
        const span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = `[${taskObj.email}] : ${taskObj.task}`;
        
        const btn = document.createElement('button');
        btn.className = 'delete-btn';
        btn.textContent = 'TERMINATE';
        btn.onclick = () => {
            // Remove from array based on ID, save, and re-render
            tasksArray = tasksArray.filter(t => t.id !== taskObj.id);
            saveTasks();
            renderTasks();
        };
        
        li.appendChild(span);
        li.appendChild(btn);
        taskList.appendChild(li);
    });
}

// =========================================
// MODULE 2: INTERACTIVE CAROUSEL
// =========================================
const slides = document.querySelectorAll('.slide');
if (slides.length > 0) {
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    let currentSlide = 0;

    function updateCarousel(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }

    nextBtn.addEventListener('click', () => updateCarousel((currentSlide + 1) % slides.length));
    prevBtn.addEventListener('click', () => updateCarousel((currentSlide - 1 + slides.length) % slides.length));
    dots.forEach((dot, index) => dot.addEventListener('click', () => updateCarousel(index)));
}

// =========================================
// MODULE 3: ASYNC API FETCHING
// =========================================
const quoteText = document.getElementById('api-quote');
if (quoteText) {
    const authorText = document.getElementById('api-author');
    const fetchBtn = document.getElementById('fetch-quote-btn');

    async function fetchNewDirective() {
        try {
            quoteText.style.opacity = '0.5';
            quoteText.textContent = "Decrypting transmission...";
            const response = await fetch('https://dummyjson.com/quotes/random');
            const data = await response.json();
            quoteText.style.opacity = '1';
            quoteText.textContent = `"${data.quote}"`;
            authorText.textContent = `- ${data.author}`;
        } catch (error) {
            quoteText.style.opacity = '1';
            quoteText.textContent = "Network isolated. Rely on internal discipline.";
        }
    }
    window.addEventListener('DOMContentLoaded', fetchNewDirective);
    fetchBtn.addEventListener('click', fetchNewDirective);
}

// =========================================
// MODULE 4: ARSENAL FILTERING & SORTING 
// =========================================
const productContainer = document.getElementById('product-container');
if (productContainer) {
    // Product Database Array
    const products = [
        { id: 1, title: "Atomic Habits", category: "mindset", price: 15, rating: 4.9 },
        { id: 2, title: "Do Hard Things", category: "mindset", price: 18, rating: 4.8 },
        { id: 3, title: "VS Code Architecture", category: "tech", price: 0, rating: 5.0 },
        { id: 4, title: "Mechanical Keyboard", category: "tech", price: 120, rating: 4.7 },
        { id: 5, title: "Soya Chunks Protocol", category: "fitness", price: 12, rating: 4.6 },
        { id: 6, title: "Hypertrophy Dumbbells", category: "fitness", price: 85, rating: 4.9 }
    ];

    const filterBtns = document.querySelectorAll('.filter-btn');
    const sortSelect = document.getElementById('sort-select');

    // Function to inject products into the DOM
    function renderProducts(productList) {
        productContainer.innerHTML = ""; // Clear existing
        productList.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <span class="product-tag">${product.category}</span>
                <h4 class="product-title">${product.title}</h4>
                <div class="product-meta">
                    <span class="product-rating">★ ${product.rating}</span>
                    <span class="product-price">$${product.price}</span>
                </div>
            `;
            productContainer.appendChild(card);
        });
    }

    // Filter Logic
    function applyFilterAndSort() {
        const activeFilter = document.querySelector('.filter-btn.active').dataset.category;
        const sortValue = sortSelect.value;

        // 1. Filter
        let filteredData = activeFilter === 'all' 
            ? [...products] 
            : products.filter(p => p.category === activeFilter);

        // 2. Sort
        if (sortValue === 'price-low') filteredData.sort((a, b) => a.price - b.price);
        if (sortValue === 'price-high') filteredData.sort((a, b) => b.price - a.price);
        if (sortValue === 'rating') filteredData.sort((a, b) => b.rating - a.rating);

        renderProducts(filteredData);
    }

    // Event Listeners for Filter Buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            applyFilterAndSort();
        });
    });

    // Event Listener for Sorting Dropdown
    sortSelect.addEventListener('change', applyFilterAndSort);

    // Initial Load
    renderProducts(products);
}