const menuData = {
    // 1. قسم الحلويات (يشمل كل أصناف الكيك والوافل والبان كيك والطواجن)
    desserts: [
        // المولتن كيك
        { name: "مولتن كلاسيك", price: "90", desc: "قلب شوكولاتة ذائب", img: "" },
        { name: "مولتن نوتيلا", price: "110", desc: "محشو بنوتيلا أصلية", img: "" },
        { name: "مولتن ميكس شوكليت", price: "110", desc: "ميكس شوكولاتة بيضاء وداكنة", img: "" },
        { name: "مولتن ميكس نوتيلا ايبرو", price: "115", desc: "نوتيلا مع صوص ايبرو", img: "" },
        { name: "مولتن لوتس", price: "120", desc: "بزبدة وصوص اللوتس", img: "" },
        { name: "مولتن فستق", price: "130", desc: "بكريمة الفستق الغنية", img: "" },
        { name: "مولتن سوبر ميكس بوم", price: "190", desc: "الإصدار الخاص بميكس بوم", img: "" },
        // الوافل
        { name: "وافل نوتيلا", price: "45", desc: "وافل بصوص النوتيلا", img: "" },
        { name: "وافل وايت", price: "45", desc: "بصوص الشوكولاتة البيضاء", img: "" },
        { name: "وافل ميكس", price: "50", desc: "نوتيلا مع وايت شوكليت", img: "" },
        { name: "وافل لوتس", price: "65", desc: "بزبدة وقطع اللوتس", img: "" },
        { name: "وافل ميكس بوم", price: "65", desc: "ميكس صوصات ميكس بوم", img: "" },
        { name: "تورته وافل (3 دور)", price: "370", desc: "وافل عملاق للمشاركة", img: "" },
        // البان كيك
        { name: "بان كيك نوتيلا", price: "50", desc: "قطع بان كيك هشة بالنوتيلا", img: "" },
        { name: "بان كيك لوتس", price: "70", desc: "بصوص اللوتس المقرمش", img: "" },
        { name: "بان كيك ميكس بوم", price: "150", desc: "تشكيلة بان كيك كاملة", img: "" },
        // سان سبستيان
        { name: "سان سبستيان كراميل", price: "85", desc: "تشيز كيك محروقة بصوص كراميل", img: "" },
        { name: "سان سبستيان نوتيلا", price: "85", desc: "بصوص النوتيلا الغني", img: "" },
        { name: "سان سبستيان ميكس بوم", price: "95", desc: "سان سبستيان بخلطة ميكس بوم", img: "" },
        // ديسباسيتو والطواجن
        { name: "ديسباسيتو نوتيلا", price: "90", desc: "كيك براوني ناعم بصوص نوتيلا", img: "" },
        { name: "ديسباسيتو ميكس مكسرات", price: "110", desc: "ديسباسيتو غني بالمكسرات", img: "" },
        { name: "طاجن السعادة", price: "75", desc: "ميكس شوكولاتة ونوتيلا وكيك", img: "" },
        { name: "طاجن جلاكسي", price: "85", desc: "بشوكولاتة جلاكسي الأصلية", img: "" },
        { name: "طاجن نوتيلا أوريو", price: "80", desc: "ميكس نوتيلا مع قطع الأوريو", img: "" },
        // السينابون
        { name: "سينابون كلاسيك", price: "55", desc: "لفائف القرفة بالصوص الأبيض", img: "" },
        { name: "سينابون نوتيلا", price: "70", desc: "بصوص النوتيلا الغني", img: "" }
    ],

    // 2. قسم الآيس كريم والمشروبات الباردة
    coldStuff: [
        { name: "آيس رول فواكه", price: "50", desc: "آيس كريم رول طازج بالفواكه", img: "" },
        { name: "آيس رول نوتيلا أوريو", price: "60", desc: "آيس كريم رول نوتيلا وأوريو", img: "" },
        { name: "ميلك شيك أوريو", price: "60", desc: "ميكس أوريو مع حليب بارد", img: "" },
        { name: "ميلك شيك كيت كات", price: "65", desc: "ميلك شيك غني بقطع الكيت كات", img: "" },
        { name: "سموزي مانجو", price: "40", desc: "مانجو طازجة مثلجة", img: "" },
        { name: "سموزي ليمون نعناع", price: "40", desc: "منعش جداً", img: "" },
        { name: "موهيتو بلو بيري", price: "50", desc: "موهيتو بالتوت الأزرق والليمون", img: "" },
        { name: "آيس لاتييه", price: "45", desc: "قهوة باردة مع حليب وثلج", price: "45", img: "" },
        { name: "آيس كوفي فستق", price: "80", desc: "قهوة مثلجة بنكهة الفستق", img: "" }
    ],

    // 3. قسم القهوة والمشروبات الساخنة
    hotStuff: [
        { name: "إسبريسو سنجل", price: "30", desc: "قهوة مركزة", img: "" },
        { name: "إسبريسو دبل", price: "45", desc: "جرعة مضاعفة من القهوة", img: "" },
        { name: "كابتشينو", price: "45", desc: "إسبريسو مع رغوة حليب كثيفة", img: "" },
        { name: "لاتيه", price: "45", desc: "قهوة بالحليب الكريمي ناعم", img: "" },
        { name: "فلات وايت", price: "50", desc: "قهوة قوية بحليب ناعم", img: "" },
        { name: "قهوة تركي", price: "30", desc: "بن ممتاز (فاتح/وسط/غامق)", img: "" },
        { name: "قهوة فرنساوي", price: "45", desc: "قهوة بالحليب على الطريقة الفرنسية", img: "" },
        { name: "سحلب ميكس", price: "60", desc: "سحلب بالمكسرات والفواكه", img: "" },
        { name: "هوت شوكليت", price: "50", desc: "شوكولاتة ساخنة غنية", img: "" }
    ]
};

function displayMenu() {
    renderSection(menuData.desserts, "desserts");
    renderSection(menuData.coldStuff, "cold-drinks");
    renderSection(menuData.hotStuff, "hot-drinks");
}

function renderSection(items, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = items.map(item => `
        <div class="item-card">
            <div class="item-image">
                <img src="${item.img}" onerror="this.src='https://via.placeholder.com/200/f8f5f2/4a3b28?text=Mix+Boom'" alt="${item.name}">
            </div>
            <div class="item-info">
                <div class="name-price">
                    <h3>${item.name}</h3>
                    <span class="price">${item.price} EGP</span>
                </div>
                <p class="description">${item.desc}</p>
            </div>
        </div>
    `).join('');
}

document.addEventListener("DOMContentLoaded", displayMenu);