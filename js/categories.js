const allCategories = [
    { name: "تجارة إلكترونية", icon: "🛒", count: 245, description: "متاجر إلكترونية، أنظمة دفع، إدارة المخزون" },
    { name: "إنتاجية", icon: "📊", count: 189, description: "إدارة المهام، CRM، أنظمة إدارة المحتوى" },
    { name: "تعليم", icon: "📚", count: 156, description: "منصات تعليمية، إدارة الطلاب، اختبارات إلكترونية" },
    { name: "صحة", icon: "🏥", count: 98, description: "إدارة المستشفيات، تتبع المرضى، الطب الرقمي" },
    { name: "ألعاب", icon: "🎮", count: 134, description: "ألعاب ويب، ألعاب محمولة، ألعاب تعليمية" },
    { name: "مالية", icon: "💰", count: 87, description: "تطبيقات البنوك، محافظ رقمية، تداول العملات" },
    { name: "سفر", icon: "✈️", count: 76, description: "حجز الرحلات، إدارة الفنادق، دليل السياحة" },
    { name: "طعام", icon: "🍕", count: 65, description: "توصيل الطعام، إدارة المطاعم، وصفات الطبخ" },
    { name: "وسائل التواصل", icon: "💬", count: 112, description: "شبكات اجتماعية، تطبيقات المحادثة" },
    { name: "عقارات", icon: "🏠", count: 93, description: "بيع وشراء العقارات، إدارة الممتلكات" },
    { name: "رياضة", icon: "⚽", count: 54, description: "تتبع اللياقة، إدارة الفرق، نتائج المباريات" },
    { name: "أخبار وإعلام", icon: "📰", count: 71, description: "منصات الأخبار، إدارة المحتوى، البودكاست" }
];

function renderCategories() {
    const container = document.getElementById('categoriesGrid');
    if (!container) return;

    container.innerHTML = allCategories.map(category => `
        <a href="projects.html?category=${encodeURIComponent(category.name)}" class="category-card-large">
            <div class="category-icon-large">${category.icon}</div>
            <h3 class="category-name">${category.name}</h3>
            <p class="category-description">${category.description}</p>
            <p class="category-count">${category.count} مشروع متاح</p>
        </a>
    `).join('');
}

document.addEventListener('DOMContentLoaded', renderCategories);
