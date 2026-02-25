const allProjects = [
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
    },
    {
        id: 4,
        title: "تطبيق توصيل طعام",
        description: "تطبيق توصيل طعام مع تتبع الطلبات ونظام تقييم",
        price: 349,
        originalPrice: 449,
        category: "طعام",
        rating: 4.6,
        sales: 67,
        tags: ["React Native", "Firebase"]
    },
    {
        id: 5,
        title: "نظام إدارة المستشفيات",
        description: "نظام شامل لإدارة المستشفيات والمرضى والمواعيد",
        price: 799,
        originalPrice: 999,
        category: "صحة",
        rating: 4.9,
        sales: 45,
        tags: ["Angular", "Spring Boot"]
    },
    {
        id: 6,
        title: "منصة تداول العملات",
        description: "منصة تداول آمنة مع رسوم بيانية متقدمة",
        price: 599,
        originalPrice: 799,
        category: "مالية",
        rating: 4.8,
        sales: 123,
        tags: ["React", "Python", "WebSocket"]
    }
];

const categories = ['الكل', 'تجارة إلكترونية', 'إنتاجية', 'تعليم', 'طعام', 'صحة', 'مالية'];

function renderFilterCategories() {
    const container = document.getElementById('filterCategories');
    if (!container) return;

    container.innerHTML = categories.map(cat => `
        <button class="filter-btn ${cat === 'الكل' ? 'active' : ''}" onclick="filterByCategory('${cat}')">${cat}</button>
    `).join('');
}

function renderProjects(projects) {
    const container = document.getElementById('projectsGrid');
    if (!container) return;

    container.innerHTML = projects.map(project => {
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

    document.getElementById('resultsCount').textContent = projects.length;
}

function filterByCategory(category) {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    const filtered = category === 'الكل' 
        ? allProjects 
        : allProjects.filter(p => p.category === category);
    
    renderProjects(filtered);
}

document.addEventListener('DOMContentLoaded', () => {
    renderFilterCategories();
    renderProjects(allProjects);
});
