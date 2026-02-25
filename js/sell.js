const sellForm = document.getElementById('sellForm');

if (sellForm) {
    sellForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const title = document.getElementById('title').value;
        const description = document.getElementById('description').value;
        const category = document.getElementById('category').value;
        const price = document.getElementById('price').value;

        if (!title || !description || !category || !price) {
            alert('يرجى ملء جميع الحقول المطلوبة');
            return;
        }

        alert('تم إرسال مشروعك بنجاح! سيتم مراجعته خلال 24-48 ساعة.');
        window.location.href = 'index.html';
    });
}

// Mobile menu
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
    });
}
