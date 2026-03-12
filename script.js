document.addEventListener('DOMContentLoaded', () => {
    fetch('liquor_data.json')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            const menuContainer = document.getElementById('liquor-menu');

            // Define the desired order of categories
            const categoryOrder = ["Beer", "Whiskey", "Vodka", "Rum", "Gin", "Tequila", "Brandy", "Wine", "Non-Alcoholic"];

            // Sort categories based on the defined order, putting any unlisted categories at the end
            const sortedCategories = Object.keys(data).sort((a, b) => {
                const indexA = categoryOrder.indexOf(a);
                const indexB = categoryOrder.indexOf(b);

                if (indexA === -1 && indexB === -1) return a.localeCompare(b); // Both unlisted, sort alphabetically
                if (indexA === -1) return 1; // a is unlisted, b comes first
                if (indexB === -1) return -1; // b is unlisted, a comes first
                return indexA - indexB; // Both listed, sort by index
            });

            sortedCategories.forEach(categoryName => {
                const categoryItems = data[categoryName];

                const categoryCard = document.createElement('div');
                categoryCard.className = 'col-12 col-md-8 col-lg-6 mb-4'; // Responsive column width

                let categoryHtml = `
                    <div class="menu-category-card">
                        <h2 class="category-title">${categoryName}</h2>
                        <div>
                `;

                categoryItems.forEach(item => {
                    categoryHtml += `
                        <div class="menu-item">
                            <span class="item-name">${item.name}</span>
                            <span class="item-volume">${item.volume}</span>
                            <span class="item-price">₹${item.price.toFixed(2)}</span>
                        </div>
                    `;
                });

                categoryHtml += `
                        </div>
                    </div>
                `;
                categoryCard.innerHTML = categoryHtml;
                menuContainer.appendChild(categoryCard);
            });
        })
        .catch(error => {
            console.error('Error fetching or parsing liquor data:', error);
            document.getElementById('liquor-menu').innerHTML = '<p class="text-center text-danger">Failed to load menu. Please try again later.</p>';
        });
});
