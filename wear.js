

const cards = [...document.querySelectorAll('.shop-product-card')];

const categoryButtons = document.querySelectorAll('.shop-category');

const searchInput = document.getElementById('searchInput');

const priceFilter = document.getElementById('priceFilter');

const priceValue = document.getElementById('priceValue');

const sortProducts = document.getElementById('sortProducts');

const productsCount = document.getElementById('productsCount');

const productsGrid = document.getElementById('productsGrid');

let selectedCategory = 'all';

function filterProducts() {

    const search = searchInput.value.toLowerCase();

    const maxPrice = Number(priceFilter.value);

    let visibleCards = cards.filter(card => {

        const category = card.dataset.category;

        const price = Number(card.dataset.price);

        const name = card.querySelector('h3').textContent.toLowerCase();

        const categoryMatch =
            selectedCategory === 'all' || category === selectedCategory;

        const searchMatch = name.includes(search);

        const priceMatch = price <= maxPrice;

        return categoryMatch && searchMatch && priceMatch;

    });

    if (sortProducts.value === 'low') {
        visibleCards.sort((a, b) =>
            Number(a.dataset.price) - Number(b.dataset.price)
        );
    }

    if (sortProducts.value === 'high') {
        visibleCards.sort((a, b) =>
            Number(b.dataset.price) - Number(a.dataset.price)
        );
    }

    cards.forEach(card => card.style.display = 'none');

    visibleCards.forEach(card => {

        card.style.display = 'block';

        productsGrid.appendChild(card);

    });

    productsCount.textContent =
        `Showing ${visibleCards.length} products`;

}

categoryButtons.forEach(button => {

    button.addEventListener('click', () => {

        categoryButtons.forEach(btn =>
            btn.classList.remove('active')
        );

        button.classList.add('active');

        selectedCategory = button.dataset.category;

        filterProducts();

    });

});

searchInput.addEventListener('input', filterProducts);

priceFilter.addEventListener('input', () => {

    priceValue.textContent = '$' + priceFilter.value;

    filterProducts();

});

sortProducts.addEventListener('change', filterProducts);

filterProducts();
