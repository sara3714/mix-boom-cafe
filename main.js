// 1. لازم الأول "نعرف" المتغير ونربطه بالـ ID اللي في الـ HTML
const menuBtn = document.getElementById('go-to-menu'); 

// 2. بعدين نستخدمه
if (menuBtn) {
    menuBtn.onclick = function() {
        window.location.href = 'sub_pages/menu.html';
    };
}