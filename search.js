// 1. بدلاً من إعادة تعريف menuData، نتحقق من وجودها أولاً
// نستخدم let لتجنب خطأ الـ Redeclaration
let currentMenuData = (typeof menuData !== 'undefined') ? menuData : { desserts: [], coldStuff: [], hotStuff: [] };

// 2. تجميع كل العناصر للبحث
const allSearchItems = [
    ...(currentMenuData.desserts || []),
    ...(currentMenuData.coldStuff || []),
    ...(currentMenuData.hotStuff || [])
];

function initSearch() {
    const searchInput = document.querySelector(".search_bar input");
    if (!searchInput) return;

    const searchBar = searchInput.parentElement;
    searchBar.style.position = "relative";

    // إنشاء الـ Dropdown (تأكدي من حذف القديم إذا وُجد)
    let dropdown = document.getElementById("search-dropdown");
    if (!dropdown) {
        dropdown = document.createElement("div");
        dropdown.id = "search-dropdown";
        searchBar.appendChild(dropdown);
    }

    dropdown.style.cssText = `
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: #fff;
        border: 1px solid #ddd;
        color: #000;
        z-index: 9999;
        display: none;
        max-height: 200px;
        overflow-y: auto;
        text-align: right;
        padding: 10px;
        box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    `;

    searchInput.addEventListener("input", (e) => {
        const query = e.target.value.trim().toLowerCase();
        if (!query) {
            dropdown.style.display = "none";
            return;
        }

        // البحث بمرونة أكبر (تجاهل حالة الأحرف)
        const results = allSearchItems.filter(item =>
            item.name.toLowerCase().includes(query)
        );

        if (results.length > 0) {
            dropdown.innerHTML = results.map(item => `
                <div style="padding: 10px; border-bottom: 1px solid #eee; cursor: pointer;" 
                     onclick="window.location.href='menu.html#${item.section}'">
                    <strong style="color: #d4af37;">${item.name}</strong>
                    <span style="font-size: 0.8em; color: #666;"> - ${item.price} EGP</span>
                </div>
            `).join('');
            dropdown.style.display = "block";
        } else {
            dropdown.innerHTML = "<div style='padding:5px; color:#888;'>مفيش نتائج للي بتدور عليه 😅</div>";
            dropdown.style.display = "block";
        }
    });

    // إغلاق القائمة عند الضغط خارجها
    document.addEventListener("click", (e) => {
        if (!searchBar.contains(e.target)) {
            dropdown.style.display = "none";
        }
    });
}

// تشغيل السكريبت بعد تحميل الصفحة
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSearch);
} else {
    initSearch();
}