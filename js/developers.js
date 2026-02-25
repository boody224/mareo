const developers = [
    {
        id: 1,
        name: "أحمد محمد",
        title: "مطور Full Stack",
        rating: 4.9,
        projects: 23,
        sales: 156,
        skills: ["React", "Node.js", "MongoDB", "TypeScript"],
        verified: true,
        topSeller: true
    },
    {
        id: 2,
        name: "فاطمة أحمد",
        title: "مطورة Frontend",
        rating: 4.8,
        projects: 18,
        sales: 89,
        skills: ["Vue.js", "CSS", "JavaScript", "Figma"],
        verified: true,
        topSeller: false
    },
    {
        id: 3,
        name: "محمد علي",
        title: "مطور Mobile",
        rating: 4.7,
        projects: 15,
        sales: 67,
        skills: ["React Native", "Flutter", "Firebase"],
        verified: false,
        topSeller: false
    },
    {
        id: 4,
        name: "سارة حسن",
        title: "مطورة Backend",
        rating: 4.9,
        projects: 31,
        sales: 158,
        skills: ["Python", "Django", "PostgreSQL", "AWS"],
        verified: true,
        topSeller: true
    },
    {
        id: 5,
        name: "عمر خالد",
        title: "مطور DevOps",
        rating: 4.6,
        projects: 12,
        sales: 45,
        skills: ["Docker", "Kubernetes", "AWS", "Jenkins"],
        verified: false,
        topSeller: false
    },
    {
        id: 6,
        name: "نور الدين",
        title: "مطور UI/UX",
        rating: 4.8,
        projects: 27,
        sales: 112,
        skills: ["Figma", "Adobe XD", "Sketch"],
        verified: true,
        topSeller: false
    }
];

function renderDevelopers() {
    const container = document.getElementById('developersGrid');
    if (!container) return;

    container.innerHTML = developers.map(dev => `
        <div class="developer-card">
            <div class="developer-header">
                <div class="developer-avatar">${dev.name.charAt(0)}</div>
                <div class="developer-badges">
                    ${dev.verified ? '<span class="badge-verified">معتمد ✓</span>' : ''}
                    ${dev.topSeller ? '<span class="badge-top">بائع مميز ⭐</span>' : ''}
                </div>
            </div>
            <div class="developer-info">
                <h3 class="developer-name">${dev.name}</h3>
                <p class="developer-title">${dev.title}</p>
                <div class="developer-rating">
                    <span class="stars">★★★★★</span>
                    <span>(${dev.rating})</span>
                </div>
            </div>
            <div class="developer-skills">
                ${dev.skills.slice(0, 3).map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                ${dev.skills.length > 3 ? `<span class="skill-tag">+${dev.skills.length - 3}</span>` : ''}
            </div>
            <div class="developer-stats">
                <div class="stat">
                    <div class="stat-value">${dev.projects}</div>
                    <div class="stat-label">مشروع</div>
                </div>
                <div class="stat">
                    <div class="stat-value">${dev.sales}</div>
                    <div class="stat-label">مبيعات</div>
                </div>
            </div>
            <div class="developer-actions">
                <button class="btn-primary btn-small" onclick="alert('عرض ملف ${dev.name}')">عرض الملف</button>
                <button class="btn-outline-small" onclick="alert('تواصل مع ${dev.name}')">تواصل</button>
            </div>
        </div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', renderDevelopers);
