// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
    });
}

// Featured Projects Data
const featuredProjects = [
    {
        id: 1,
        title: "متجر إلكتروني متكامل",
        description: "متجر إلكتروني احترافي مع نظام دفع آمن ولوحة تحكم شاملة",
        price: 299,
        originalPrice: 399,
        category: "تجارة إلكترونية",
        rating: 4.8,
        sales: 156,
        tags: ["React", "Node.js", "MongoDB"]
    },
    {
        id: 2,
        title: "تطبيق إدارة المهام",
        description: "نظام إدارة مهام متطور مع تتبع الوقت وإدارة الفرق",
        price: 199,
        originalPrice: 249,
        category: "إنتاجية",
        rating: 4.9,
        sales: 89,
        tags: ["Vue.js", "Express", "MySQL"]
    },
    {
        id: 3,
        title: "منصة تعليمية تفاعلية",
        description: "منصة تعليم إلكتروني مع نظام اختبارات وشهادات",
        price: 449,
        originalPrice: 599,
        category: "تعليم",
        rating: 4.7,
        sales: 234,
        tags: ["Next.js", "PostgreSQL", "Stripe"]
    }
];

// Categories Data
const categories = [
    { name: "تجارة إلكترونية", icon: "🛒", count: 245 },
    { name: "إنتاجية", icon: "📊", count: 189 },
    { name: "تعليم", icon: "📚", count: 156 },
    { name: "صحة", icon: "🏥", count: 98 },
    { name: "ألعاب", icon: "🎮", count: 134 },
    { name: "مالية", icon: "💰", count: 87 },
    { name: "سفر", icon: "✈️", count: 76 },
    { name: "طعام", icon: "🍕", count: 65 }
];

// Render Featured Projects
function renderFeaturedProjects() {
    const container = document.getElementById('featuredProjects');
    if (!container) return;

    container.innerHTML = featuredProjects.map(project => {
        const discount = Math.round(((project.originalPrice - project.price) / project.originalPrice) * 100);
        
        return `
            <div class="project-card">
                <div class="project-image">
                    <div class="project-icon">💻</div>
                    <div class="project-category">${project.category}</div>
                    ${project.originalPrice > project.price ? `<div class="project-discount">خصم ${discount}%</div>` : ''}
                </div>
                <div class="project-content">
                    <div class="project-rating">
                        <div>
                            <span class="stars">★★★★★</span>
                            <span>(${project.rating})</span>
                        </div>
                        <span>${project.sales} مبيعات</span>
                    </div>
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-description">${project.description}</p>
                    <div class="project-tags">
                        ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                    <div class="project-footer">
                        <div class="project-price">
                            <span class="price">$${project.price}</span>
                            ${project.originalPrice > project.price ? `<span class="original-price">$${project.originalPrice}</span>` : ''}
                        </div>
                        <a href="project-details.html?id=${project.id}" class="btn-view">عرض التفاصيل</a>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Render Categories
function renderCategories() {
    const container = document.getElementById('categoriesGrid');
    if (!container) return;

    container.innerHTML = categories.map(category => `
        <a href="projects.html?category=${encodeURIComponent(category.name)}" class="category-card">
            <div class="category-icon">${category.icon}</div>
            <h3 class="category-name">${category.name}</h3>
            <p class="category-count">${category.count} مشروع</p>
        </a>
    `).join('');
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderFeaturedProjects();
    renderCategories();
});
