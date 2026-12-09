
 // ===================================
 // 1. قائمة المنتجات
 // ===================================

const products = [
{
id: 1,
code: "F00",
name: "لوحة فوم حسب الطلب ",
type: "foam",
price: 55,
image: "images/Made to order.png",
category: "متاجر و كافيهات"
},
{
id: 2,
code: "B08",
name: "لوحة برواز حسب طلب",
type: "frame",
price: 85,
image: "images/Made to order.png",
category: "دينية"
},
{
    id: 3,
    code: "F01",
    name: "لوحة فوم DON'T STOP BELIEVING",
    type: "foam",
    price: 55,
    image: "images/product1-foam.png",
    category: "كرة قدم"
},
{
    id: 4,
    code: "F02",
    name: "لوحة فوم ميسي",
    type: "foam",
    price: 55,
    image: "images/product2-foam.png",
    category: "كرة قدم"
},
{
    id: 5,
    code: "B01",
    name: "لوحة برواز GTA 6",
    type: "frame",
    price: 85,
    image: "images/product1-frame.png",
    category: "ألعاب"
},
{
    id: 6,
    code: "B02",
    name: "لوحة برواز God of War ",
    type: "frame",
    price: 85,
    image: "images/product2-frame.png",
    category: "العاب"
},
{
    id: 7,
    name: "لوحة برواز GTA 6 ",
    code: "B03",
    type: "frame",
    price: 85,
    image: "images/product3-frame.png",
    category: "ألعاب"
},
{
    id: 8,
    code: "B04",
    name: "لوحة برواز Coffee Shop",
    type: "frame",
    price: 85,
    image: "images/product4-frame.png",
    category: "متاجر و كافيهات"
},
{
    id: 9,
    code: "B05",
    name: "لوحة برواز ميسي",
    type: "frame",
    price: 85,
    image: "images/product5-frame.png",
    category: "كرة قدم"
},
{
    id: 10,
    code: "B06",
    name: "لوحة برواز ",
    type: "frame",
    price: 85,
    image: "images/product6-frame.png",
    category: "أنمي"
},
{
    id: 11,
    code: "B07",
    name: "لوحة برواز NARUTO",
    type: "frame",
    price: 85,
    image: "images/product7-frame.png",
    category: "أنمي"
},
{
    id: 12,
    code: "B010",
    name: "لوحة برواز ITACHI UCHIHA",
    type: "frame",
    price: 85,
    image: "images/product8-frame.png",
    category: "أنمي"
},
{
    id: 13,
    code: "B011",
    name: "لوحة برواز one piese",
    type: "frame",
    price: 85,
    image: "images/product9-frame.png",
    category: "أنمي"
},
{
    id: 14,
    code: "B012",
    name: "لوحة برواز LUFFY",
    type: "frame",
    price: 85,
    image: "images/product10-frame.png",
    category: "أنمي"
},
{
    id: 15,
    code: "B013",
    name: "لوحة برواز SPIDERMAN",
    type: "frame",
    price: 85,
    image: "images/product11-frame.png",
    category: "أنمي"
},
{
    id: 16,
    code: "F02",
    name: "لوحة فوم نيمار",
    type: "foam",
    price: 55,
    image: "images/product3-foam.png",
    category: "كرة قدم"
},
{
    id: 17,
    code: "F02",
    name: "لوحة فوم اهلي طرابلس",
    type: "foam",
    price: 55,
    image: "images/product4-foam.png",
    category: "كرة قدم"
},
{
    id: 18,
    code: "F02",
    name: "لوحة فوم انمي",
    type: "foam",
    price: 55,
    image: "images/product5-foam.png",
    category: "أنمي"
},
{
    id: 19,
    code: "B013",
    name: "لوحة برواز تيوتا FJ ",
    type: "frame",
    price: 85,
    image: "images/product12-frame.webp",
    category: "سيارات"
},
{
    id: 20,
    code: "B014",
    name: "لوحة برواز تيوتا هيلوكس",
    type: "frame",
    price: 85,
    image: "images/product13-frame.webp",
    category: "سيارات"
},
{
    id: 21,
    code: "B014",
    name: "لوحة برواز تيوتا كامري ",
    type: "frame",
    price: 85,
    image: "images/product15-frame.webp",
    category: "سيارات"
},
{
    id: 22,
    code: "B016",
    name: "لوحة برواز تيوتا لاندكروزا ",
    type: "frame",
    price: 85,
    image: "images/product16-frame.webp",
    category: "سيارات"
},
{
    id: 23,
    code: "B017",
    name: "لوحة برواز تيوتا لاندكروزا ",
    type: "frame",
    price: 85,
    image: "images/product17-frame.webp",
    category: "سيارات"
},
{
    id: 24,
    code: "B018",
    name: "لوحة برواز دودج تشرجر",
    type: "frame",
    price: 85,
    image: "images/product18-frame.webp",
    category: "سيارات"
},
{
    id: 25,
    code: "B019",
    name: "لوحة برواز موستنق",
    type: "frame",
    price: 85,
    image: "images/product19-frame.webp",
    category: "سيارات"
},
{
    id: 26,
    code: "B020",
    name: "لوحة برواز مرسيدس AMG",
    type: "frame",
    price: 85,
    image: "images/product20-frame.webp",
    category: "سيارات"
},
{
    id: 27,
    code: "B021",
    name: "لوحة برواز تيوتا سوبرا",
    type: "frame",
    price: 85,
    image: "images/product21-frame.webp",
    category: "سيارات"
},
{
    id: 28,
    code: "B022",
    name: "لوحة برواز BMW",
    type: "frame",
    price: 85,
    image: "images/product22-frame.webp",
    category: "سيارات"
},
{
    id: 29,
    code: "B023",
    name: "لوحة برواز بورش ",
    type: "frame",
    price: 85,
    image: "images/product23-frame.webp",
    category: "سيارات"
},
{
    id: 30,
    code: "B024",
    name: "لوحة برواز تيوتا سوبرا",
    type: "frame",
    price: 85,
    image: "images/product24-frame.webp",
    category: "سيارات"
},
{
    id: 31,
    code: "B024",
    name: "لوحة برواز ",
    type: "frame",
    price: 85,
    image: "images/product25-frame.webp",
    category: "سيارات"
},
{
    id: 32,
    code: "B026",
    name: "لوحة برواز تيوتا سوبرا",
    type: "frame",
    price: 85,
    image: "images/product26-frame.webp",
    category: "سيارات"
},
{
    id: 33,
    code: "B027",
    name: "لوحة برواز بورش",
    type: "frame",
    price: 85,
    image: "images/product27-frame.webp",
    category: "سيارات"
},
{
    id: 34,
    code: "B028",
    name: "لوحة برواز BMW",
    type: "frame",
    price:855,
    image: "images/product28-frame.webp",
    category: "سيارات"
},
{
    id: 35,
    code: "B029",
    name: "لوحة برواز دودج تشلنجر",
    type: "frame",
    price:855,
    image: "images/product29-frame.webp",
    category: "سيارات"
},
{
    id: 36,
    code: "B030",
    name: "لوحة برواز مرسيدس AMG ",
    type: "frame",
    price:855,
    image: "images/product30-frame.webp",
    category: "سيارات"
},
{
    id: 37,
    code: "B031",
    name: "لوحة برواز دودج تشلنجر",
    type: "frame",
    price: 85,
    image: "images/product31-frame.webp",
    category: "سيارات"
},
{
    id: 38,
    code: "B032",
    name: "لوحة برواز دودج تشارجر",
    type: "frame",
    price: 85,
    image: "images/product32-frame.webp",
    category: "سيارات"
},
{
    id: 39,
    code: "B033",
    name: "لوحة برواز دودج تشارجر ",
    type: "frame",
    price: 85,
    image: "images/product33-frame.webp",
    category: "سيارات"
},
{
    id: 40,
    code: "B034",
    name: "لوحة برواز BMW",
    type: "frame",
    price: 85,
    image: "images/product34-frame.webp",
    category: "سيارات"
},
  {
    id: 41,
    code: "B035",
    name: "لوحة برواز دينية",
    type: "frame",
    price: 85,
    image: "images/product35.webp",
    category: "دينية"
},
    {
    id: 42,
    code: "B036",
    name: "لوحة برواز كرومي",
    type: "frame",
    price: 85,
    image: "images/product36.webp",
    category: "أطفال"
},
    {
    id: 43,
    code: "B037",
    name: "لوحة برواز دينية",
    type: "frame",
    price: 85,
    image: "images/product37.webp",
    category: "دينية"
},
    {
    id: 47,
    code: "B038",
    name: "لوحة برواز فتيات القوه",
    type: "frame",
    price: 85,
    image: "images/product38.webp",
    category: "أطفال"
},
    {
    id: 45,
    code: "B039",
    name: "لوحة برواز دينية",
    type: "frame",
    price: 85,
    image: "images/product39.webp",
    category: "دينية"
},
    {
    id: 46,
    code: "B041",
    name: "لوحة برواز",
    type: "frame",
    price: 85,
    image: "images/product41.webp",
    category: "دينية"
},
  {
    id: 47,
    code: "B040",
    name: "لوحة برواز ديبب الثلاثه",
    type: "frame",
    price: 85,
    image: "images/product40.webp",
    category: "أطفال"
},
    {
    id: 48,
    code: "B042",
    name: "لوحة برواز",
    type: "frame",
    price: 85,
    image: "images/product42.webp",
    category: "أطفال"
},
    {
    id: 49,
    code: "B043",
    name: "لوحة برواز دينية",
    type: "frame",
    price: 85,
    image: "images/product43.webp",
    category: "دينية"
},
      {
    id: 50,
    code: "B044",
    name: "لوحة برواز ماشا و الدب",
    type: "frame",
    price: 85,
    image: "images/product44.webp",
    category: "أطفال"
},
      {
    id: 51,
    code: "B045",
    name: "لوحة الفضاء",
    type: "frame",
    price: 85,
    image: "images/product45.webp",
    category: "أطفال"
},
      {
    id: 52,
    code: "B046",
    name: "لوحة برواز ديبب الثلاثه",
    type: "frame",
    price: 85,
    image: "images/product46.webp",
    category: "أطفال"
},
        {
    id: 53,
    code: "B047",
    name: "لوحة برواز ديبب الثلاثه",
    type: "frame",
    price: 85,
    image: "images/product47.webp",
    category: "أطفال"
},
        {
    id: 54,
    code: "B048",
    name: "لوحة برواز ديبب الثلاثه",
    type: "frame",
    price: 85,
    image: "images/product48.webp",
    category: "أطفال"
},
        {
    id: 55,
    code: "B049",
    name: "لوحة برواز هيلوكاتي",
    type: "frame",
    price: 85,
    image: "images/product49.webp",
    category: "أطفال"
},
        {
    id: 56,
    code: "B050",
    name: "لوحة برواز فتيات القوه",
    type: "frame",
    price: 85,
    image: "images/product50.webp",
    category: "أطفال"
},
        {
    id: 57,
    code: "B051",
    name: "لوحة برواز GTA 6",
    type: "frame",
    price: 85,
    image: "images/product51.webp",
    category: "ألعاب"
},
          {
    id: 58,
    code: "B052",
    name: "لوحة برواز UNCHARTED 4",
    type: "frame",
    price: 85,
    image: "images/product52.webp",
    category: "ألعاب"
},
          {
    id: 59,
    code: "B053",
    name: "لوحة برواز ردد ردمشن",
    type: "frame",
    price: 85,
    image: "images/product53.webp",
    category: "أطفال"
},
          {
    id: 60,
    code: "B054",
    name: "لوحة برواز ردد ردمشن",
    type: "frame",
    price: 85,
    image: "images/product54.webp",
    category: "ألعاب"
},
  {
    id: 61,
    code: "B055",
    name: "لوحة برواز ردد ردمشن",
    type: "frame",
    price: 85,
    image: "images/product55.webp",
    category: "ألعاب"
},
{
    id: 62,
    code: "B055",
    name: "لوحة برواز ردد ردمشن",
    type: "frame",
    price: 85,
    image: "images/product56.webp",
    category: "ألعاب"
},
{
    id: 63,
    code: "B057",
    name: "لوحة برواز ردد ردمشن",
    type: "frame",
    price: 85,
    image: "images/product57.webp",
    category: "ألعاب"
},
  {
    id: 64,
    code: "B058",
    name: "لوحة برواز GTA 6",
    type: "frame",
    price: 85,
    image: "images/product58.webp",
    category: "ألعاب"
},
  {
    id: 65,
    code: "B059",
    name: "لوحة برواز vice city",
    type: "frame",
    price: 85,
    image: "images/product59.webp",
    category: "ألعاب"
},{
    id: 66,
    code: "B060",
    name: "لوحة برواز GAME",
    type: "frame",
    price: 85,
    image: "images/product60.webp",
    category: "ألعاب"
},{
    id: 67,
    code: "B061",
    name: "لوحة برواز GAME OVER",
    type: "frame",
    price: 85,
    image: "images/product61.webp",
    category: "ألعاب"
},{
    id: 68,
    code: "B062",
    name: "لوحة برواز بلايستيشن",
    type: "frame",
    price: 85,
    image: "images/product62.webp",
    category: "ألعاب"
},{
    id: 69,
    code: "B063",
    name: "لوحة برواز X O ∆ ",
    type: "frame",
    price: 85,
    image: "images/product63.webp",
    category: "ألعاب"
},{
    id: 70,
    code: "B064",
    name: "لوحة برواز R ",
    type: "frame",
    price: 85,
    image: "images/product64.webp",
    category: "ألعاب"
},{
    id: 71,
    code: "B065",
    name: "لوحة برواز يد بلايستيشن",
    type: "frame",
    price: 85,
    image: "images/product65.webp",
    category: "ألعاب"
},{
    id: 72,
    code: "B066",
    name: "لوحة برواز GAMER",
    type: "frame",
    price: 85,
    image: "images/product66.webp",
    category: "ألعاب"
},
  {
    id: 73,
    code: "B067",
    name: "لوحة برواز GAMER AT WORK",
    type: "frame",
    price: 85,
    image: "images/product67.webp",
    category: "ألعاب"
},
  {
    id: 74,
    code: "B068",
    name: "لوحة برواز God of War",
    type: "frame",
    price: 85,
    image: "images/product68.webp",
    category: "ألعاب"
},
  {
    id: 75,
    code: "B069",
    name: "لوحة برواز God of War",
    type: "frame",
    price: 85,
    image: "images/product69.webp",
    category: "ألعاب"
},
  {
    id: 76,
    code: "B070",
    name: "لوحة برواز Bubbles",
    type: "frame",
    price: 85,
    image: "images/product70.webp",
    category: "أطفال"
},
  {
    id: 77,
    code: "B071",
    name: "لوحة برواز Buttercup",
    type: "frame",
    price: 85,
    image: "images/product71.webp",
    category: "أطفال"
},
  {
    id: 78,
    code: "B072",
    name: "لوحة برواز فتيات القوه في GYM MOD",
    type: "frame",
    price: 85,
    image: "images/product72.webp",
    category: "أطفال"
},{
    id: 79,
    code: "B073",
    name: "لوحة برواز فتيات القوه في GYM MOD",
    type: "frame",
    price: 85,
    image: "images/product73.webp",
    category: "أطفال"
},{
    id: 80,
    code: "B074",
    name: "لوحة برواز فتيات القوه في GYM MOD",
    type: "frame",
    price: 85,
    image: "images/product74.webp",
    category: "أطفال"
},{
    id: 81,
    code: "B075",
    name: "لوحة برواز God of War",
    type: "frame",
    price: 85,
    image: "images/product75.webp",
    category: "ألعاب"
},
];

// ===================================
// 2. إعدادات الخصم
// ===================================

// غيّر الرقم هنا لتعديل نسبة الخصم على جميع المنتجات
const DISCOUNT_PERCENT = 20;

// حساب السعر بعد الخصم
function getDiscountedPrice(price) {
    return Number(
        (Number(price) * (1 - DISCOUNT_PERCENT / 100)).toFixed(2)
    );
}

// ===================================
// 3. المتغيرات
// ===================================

let selectedCategory = "الكل";
let selectedType = "all";

// ===================================
// 4. الحصول على رمز اللوحة
// ===================================

function getProductCode(item) {
    if (item.code) return item.code;

    const originalProduct = products.find(
        product => product.id == item.id
    );

    return originalProduct ? originalProduct.code : "غير محدد";
}

// ===================================
// 5. عرض المنتجات
// ==================================
function filterProducts(category) {
    selectedCategory = category;
    renderProducts();
}


function renderProducts() {
    const container = document.getElementById("product-list");

    if (!container) {
        console.error("لم يتم العثور على product-list");
        return;
    }

    container.innerHTML = "";

    const filteredProducts = products.filter(product => {
        const categoryMatch =
            selectedCategory === "الكل" ||
            product.category === selectedCategory;

        const typeMatch =
            selectedType === "all" ||
            product.type === selectedType;

        return categoryMatch && typeMatch;
    });

    filteredProducts.forEach(product => {
        const discountedPrice = getDiscountedPrice(product.price);

        container.innerHTML += `
            <div class="product-card">
                <div class="discount-badge">
                    خصم ${DISCOUNT_PERCENT}%
                </div>

                <img src="${product.image}"
                     alt="${product.name}"
                     loading="lazy">

                <h3>${product.name}</h3>

                <p>
                    <del>${product.price} د.ل</del>
                    <strong>${discountedPrice} د.ل</strong>
                </p>

                <a href="product.html?id=${product.id}">
                    عرض المزيد
                </a>
            </div>
        `;
    });
}
                    
      

// ===================================
// 6. فلترة نوع المنتج
// ===================================

function filterType(type) {
    selectedType = type;
    selectedCategory = "الكل";
    renderProducts();
}

function renderProducts() {
    const container = document.getElementById("product-list");

    if (!container) {
        console.error("لم يتم العثور على product-list");
        return;
    }

    container.innerHTML = "";

    const filteredProducts = products.filter(product => {
        const categoryMatch =
            selectedCategory === "الكل" ||
            product.category === selectedCategory;

        const typeMatch =
            selectedType === "all" ||
            product.type === selectedType;

        return categoryMatch && typeMatch;
    });

    filteredProducts.forEach(product => {
        const discountedPrice = getDiscountedPrice(product.price);

        container.innerHTML += `
            <div class="product-card">
                <div class="discount-badge">
                    خصم ${DISCOUNT_PERCENT}%
                </div>

                <img src="${product.image}"
                     alt="${product.name}"
                     loading="lazy">

                <h3>${product.name}</h3>

                <p>
                    <del>${product.price} د.ل</del>
                    <strong>${discountedPrice} د.ل</strong>
                </p>

                <a href="product.html?id=${product.id}">
                    عرض المزيد
                </a>
            </div>
        `;
    });
}
//===================================
// 8. نظام السلة
// ===================================


function getCart() {
    try {
        const cart = JSON.parse(
            localStorage.getItem("lamsaCart")
        ) || [];

        return cart.map(item => {

            const finalPrice = Number(
                item.price !== undefined
                    ? item.price
                    : item.basePrice
            );

            return {
                ...item,

                // السعر النهائي بدون إعادة الخصم
                price: finalPrice,

                quantity: Math.max(
                    1,
                    Number(item.quantity) || 1
                )
            };
        });

    } catch (error) {
        return [];
    }
}


function getDiscountedPriceWithRate(price, discount) {
    return Number(
        (Number(price) * (1 - Number(discount) / 100)).toFixed(2)
    );
}

// تحديث عدد المنتجات والإجمالي في الصفحة الرئيسية

function updateCartSummary() {
    const cart = getCart();

    const countElement = document.getElementById("cart-count");
    const totalElement = document.getElementById("cart-total");

    const count = cart.reduce(
        (sum, item) => sum + Number(item.quantity || 0),
        0
    );

    const total = cart.reduce(
        (sum, item) =>
            sum + Number(item.price || 0) * Number(item.quantity || 0),
        0
    );

    if (countElement) {
        countElement.textContent = count;
    }

    if (totalElement) {
        totalElement.textContent = Number(total.toFixed(2));
    }
}

function saveCart(cart) {
    localStorage.setItem("lamsaCart", JSON.stringify(cart));
    updateCartSummary();
}

// إضافة منتج للسلة

function addToCart(item) {
    const cart = getCart();

    const basePrice = Number(
        item.basePrice !== undefined ? item.basePrice : item.price
    );

    const discount = Number(
        item.discountPercent !== undefined
            ? item.discountPercent
            : DISCOUNT_PERCENT
    );

    const newItem = {
        ...item,
        code: getProductCode(item),
        basePrice: basePrice,
        discountPercent: discount,
        price: getDiscountedPriceWithRate(basePrice, discount),
        quantity: 1
    };

    cart.push(newItem);

    saveCart(cart);

    showCartNotification();
}

// إشعار إضافة المنتج للسلة
let cartNotificationTimer;

function showCartNotification() {
    let notification = document.getElementById("cart-notification");

    if (!notification) {
        notification = document.createElement("div");
        notification.id = "cart-notification";
        notification.className = "cart-notification";
        document.body.appendChild(notification);
    }

    notification.innerHTML = "✓ تمت إضافة المنتج إلى السلة";

    notification.classList.add("show");

    clearTimeout(cartNotificationTimer);

    cartNotificationTimer = setTimeout(() => {
        notification.classList.remove("show");
    }, 2500);
}

// ===================================
// 9. عرض السلة
// ===================================

function displayCart() {
    const container = document.getElementById("cart-items");

    updateCartSummary();

    if (!container) return;

    const cart = getCart();

    if (cart.length === 0) {
        container.innerHTML = "السلة فارغة";
        updateCartTotals(0);
        return;
    }

    container.innerHTML = "";

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;

        container.innerHTML += `
            <div class="cart-item">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                    loading="lazy"
                    decoding="async"
                >

                <div class="cart-item-info">

                    <h3>${item.name}</h3>

                    <p>رمز اللوحة: ${getProductCode(item)}</p>

                    ${item.size ? `<p>المقاس: ${item.size}</p>` : ""}

                    ${item.color ? `<p>اللون: ${item.color}</p>` : ""}

                    ${item.notes ? `<p>ملاحظات: ${item.notes}</p>` : ""}

                    <p>
                        السعر قبل الخصم
                    <p>
                        السعر:
                        <strong>${item.price} د.ل</strong>
                    </p>

                    <div>
                        <button onclick="changeQuantity(${index}, -1)">-</button>

                        <span>${item.quantity}</span>

                        <button onclick="changeQuantity(${index}, 1)">+</button>
                    </div>

                    <p>الإجمالي: ${Number(itemTotal.toFixed(2))} د.ل</p>

                    <button onclick="removeCartItem(${index})">
                        حذف
                    </button>

                </div>
            </div>
        `;
    });


    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    updateCartTotals(Number(total.toFixed(2)));
}

// ===================================
// 10. أسعار التوصيل
// ===================================

const shippingPrices = {
    "طرابلس": 30,
    "جنزور": 30,
    "تاجوراء": 30,
    "قصر بن غشير": 30,
    "السواني": 30,
    "الزاوية": 35,
    "صرمان": 40,
    "صبراتة": 40,
    "العجيلات": 40,
    "زوارة": 40,
    "الجميل": 40,
    "رقدالين": 40,
    "زليطن": 30,
    "الخمس": 30,
    "مصراتة": 30,
    "ترهونة": 30,
    "مسلاتة": 35,
    "بني وليد": 35,
    "غريان": 40,
    "يفرن": 45,
    "جادو": 40,
    "نالوت": 45,
    "الزنتان": 40,
    "الرجبان": 40,
    "كاباو": 50,
    "غدامس": 50,
    "مزدة": 40,
    "سرت": 30,
    "أبو قرين": 30,
    "رأس لانوف": 25,
    "البريقة": 25,
    "أجدابيا": 20,
    "جالو": 35,
    "أوجلة": 35,
    "إجخرة": 35,
    "هون": 30,
    "ودان": 30,
    "سوكنة": 35,
    "زلة": null,
    "بنغازي": 15,
    "المرج": 20,
    "البيضاء": 20,
    "شحات": 20,
    "سوسة": 25,
    "درنة": 20,
    "القبة": 25,
    "طبرق": 25,
    "أم الرزم": 25,
    "الأبيار": 25,
    "سلوق": 25,
    "قمينس": 20,
    "توكرة": 25,
    "سبها": 40,
    "أوباري": 45,
    "غات": 45,
    "مرزق": 45,
    "القطرون": 45,
    "تراغن": 50,
    "أم الأرانب": 45,
    "براك الشاطئ": 40,
    "الشويرف": 40,
    "الكفرة": 35,
    "الواحات": 35
};
window.shippingPrices = shippingPrices;
// ===================================
// 11. حساب الإجمالي والتوصيل
// ===================================

function updateCartTotals(total) {
    const city = document.getElementById("customer-city")?.value || "";

    const products = Number(total) || 0;
    const prices = window.shippingPrices || {};
    const shippingPrice = prices[city];

    const shippingElement = document.getElementById("shipping-cost");
    const totalElement = document.getElementById("total");
    const finalElement = document.getElementById("final-total");
    const depositElement = document.getElementById("deposit-amount");
    const remainingElement = document.getElementById("remaining-amount");

    const unavailable = city && (
        shippingPrice === undefined || shippingPrice === null
    );

    const shipping = city && !unavailable
        ? Number(shippingPrice)
        : 0;

    const finalTotal = products + shipping;
    const deposit = Number((products * 0.40).toFixed(2));
    const remaining = Number((finalTotal - deposit).toFixed(2));

    if (totalElement)
        totalElement.textContent = products.toFixed(2);

    if (shippingElement)
        shippingElement.textContent = !city
            ? "اختر المدينة"
            : unavailable ? "يحدد لاحقاً" : shipping.toFixed(2);

    if (finalElement)
        finalElement.textContent = !city
            ? "اختر المدينة"
            : unavailable ? "يحدد لاحقاً" : finalTotal.toFixed(2);

    if (depositElement)
        depositElement.textContent = deposit.toFixed(2);

    if (remainingElement)
        remainingElement.textContent = !city || unavailable
            ? "اختر المدينة"
            : remaining.toFixed(2);
}


// ===================================
// 12. تغيير الكمية
// ===================================

function changeQuantity(index, amount) {
    const cart = getCart();

    if (!cart[index]) return;

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart(cart);
    displayCart();
}

// ===================================
// 13. حذف منتج
// ===================================

function removeCartItem(index) {
    const cart = getCart();

    cart.splice(index, 1);

    saveCart(cart);
    displayCart();
}

// ===================================
// 14. إكمال الطلب عبر واتساب
// ===================================

function checkout() {
    const cart = getCart();

    if (cart.length === 0) {
        alert("السلة فارغة");
        return;
    }

    const nameElement = document.getElementById("customer-name");
    const phoneElement = document.getElementById("customer-phone");
    const addressElement = document.getElementById("customer-address");
    const cityElement = document.getElementById("customer-city");

    if (!nameElement || !phoneElement || !addressElement || !cityElement) {
        alert("تعذر العثور على بيانات الطلب");
        return;
    }

    const name = nameElement.value.trim();
    const phone = phoneElement.value.trim();
    const address = addressElement.value.trim();
    const city = cityElement.value;

    if (!name || !phone || !address || !city) {
        alert("يرجى تعبئة جميع بيانات الزبون");
        return;
    }

    const shipping = shippingPrices[city];

    if (shipping === null || shipping === undefined) {
        alert("سعر التوصيل لهذه المدينة لم يتم تحديده بعد");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    let message = "طلب جديد من لمسة ستور\n\n";

    message += "اسم الزبون: " + name + "\n";
    message += "رقم الهاتف: " + phone + "\n";
    message += "المدينة: " + city + "\n";
    message += "العنوان: " + address + "\n\n";

    message += "المنتجات:\n";

    cart.forEach((item, index) => {
        message += "\n" + (index + 1) + "- " + item.name;

        message += "\nرمز اللوحة: " + getProductCode(item);

        message += "\nرابط الصورة: " +
            window.location.origin + "/" + item.image;

        message += "\nالكمية: " + item.quantity;

        message += "\nالسعر قبل الخصم: " + item.basePrice + " د.ل";
        message += "\nالخصم: " + item.discountPercent + "%";
        message += "\nالسعر بعد الخصم: " + item.price + " د.ل";

        if (item.size) {
            message += "\nالمقاس: " + item.size;
        }

        if (item.color) {
            message += "\nاللون: " + item.color;
        }

        if (item.notes) {
            message += "\nملاحظات: " + item.notes;
        }

        message += "\nالإجمالي: " +
            Number((item.price * item.quantity).toFixed(2)) + " د.ل\n";
    });

    message += "\nإجمالي المنتجات بعد الخصم: " +
        Number(total.toFixed(2)) + " د.ل";

    message += "\nسعر التوصيل: " + shipping + " د.ل";

    message += "\nالإجمالي النهائي: " +
        Number((total + shipping).toFixed(2)) + " د.ل";
  const deposit = Number((total * 0.40).toFixed(2));
const remaining = Number(
    (total + shipping - deposit).toFixed(2)
);

message += "\n\nالعربون المطلوب (40%): " + deposit + " د.ل";
message += "\nالمتبقي عند الاستلام: " + remaining + " د.ل";

    const whatsappURL =
        "https://wa.me/218915258948?text=" +
        encodeURIComponent(message);

    window.location.href = whatsappURL;
}

// ===================================
// 15. شاشة تحميل الصفحات
// ===================================

// ===================================
// شاشة تحميل الصفحة
// ===================================

window.addEventListener("load", function () {
    const loader = document.getElementById("page-loader");

    if (loader) {
        loader.classList.add("loader-hidden");
    }
});

// إظهار شاشة التحميل عند الانتقال لصفحة أخرى
document.addEventListener("click", function (e) {
    const link = e.target.closest("a");

    if (!link) return;

    const href = link.getAttribute("href");

    if (
        !href ||
        href.startsWith("#") ||
        link.target === "_blank" ||
        link.hasAttribute("download") ||
        link.href.startsWith("javascript:")
    ) return;

    const loader = document.getElementById("page-loader");

    if (loader) {
        loader.classList.remove("loader-hidden");
    }
});

// معالجة الرجوع للصفحة من سجل المتصفح
window.addEventListener("pageshow", function () {
    const loader = document.getElementById("page-loader");

    if (loader) {
        loader.classList.add("loader-hidden");
    }
});
// ===================================
// تشغيل الموقع عند فتح الصفحة
// ===================================

document.addEventListener("DOMContentLoaded", function () {
    renderProducts();
    updateCartSummary();
    displayCart();

    // تحديث ملخص الطلب والعربون في صفحة إكمال الطلب
    if (document.getElementById("checkout-summary")) {
        const cart = getCart();

        const total = cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );

        updateCartTotals(total);
    }
});

// تبديل صور العروض تلقائياً
document.addEventListener("DOMContentLoaded", function () {
    const offerImages = document.querySelectorAll(".offers-slider img");

    if (offerImages.length <= 1) return;

    let currentImage = 0;

    setInterval(function () {
        offerImages[currentImage].classList.remove("active");

        currentImage = (currentImage + 1) % offerImages.length;

        offerImages[currentImage].classList.add("active");
    }, 4000);
});



// تحديث سعر التوصيل والإجمالي في صفحة إكمال الطلب

document.addEventListener("DOMContentLoaded", function () {

    const citySelect = document.getElementById("customer-city");

    function refreshCheckoutTotals() {

        const cart = getCart();

        const productsTotal = cart.reduce(function (sum, item) {
            return sum + (Number(item.price) * Number(item.quantity));
        }, 0);

        updateCartTotals(productsTotal);
    }

    if (citySelect) {
        citySelect.addEventListener("change", refreshCheckoutTotals);
    }

    refreshCheckoutTotals();

});