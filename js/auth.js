// Login Form
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        if (!email || !password) {
            alert('يرجى ملء جميع الحقول');
            return;
        }

        alert('تم تسجيل الدخول بنجاح!');
        window.location.href = 'index.html';
    });
}

// Register Form
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        if (!name || !email || !password || !confirmPassword) {
            alert('يرجى ملء جميع الحقول');
            return;
        }

        if (password !== confirmPassword) {
            alert('كلمات المرور غير متطابقة');
            return;
        }

        if (password.length < 6) {
            alert('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
            return;
        }

        alert('تم إنشاء الحساب بنجاح!');
        window.location.href = 'login.html';
    });
}
