document.addEventListener('DOMContentLoaded', () => {
    
    // العناصر المستهدفة من HTML
    const buyButtons = document.querySelectorAll('.buy-btn'); 
    const cartLink = document.querySelector('.cart-link');
    const cartDropdown = document.getElementById('cart-dropdown');
    const cartItemsList = document.getElementById('cart-items');
    const cartTotalAmount = document.getElementById('cart-total-amount');
    const checkoutButton = document.querySelector('.checkout-btn');
    const contactForm = document.querySelector('.contact-form');

    let shoppingCart = []; 

    // دالة لعرض/إخفاء السلة المنبثقة
    function toggleCartDropdown() {
        if (cartDropdown.style.display === 'block') {
            cartDropdown.style.display = 'none';
        } else {
            cartDropdown.style.display = 'block';
            renderCartItems(); 
        }
    }

    // دالة تقوم ببناء قائمة المنتجات في HTML وحساب الإجمالي
    function renderCartItems() {
        cartItemsList.innerHTML = ''; 
        let total = 0;

        if (shoppingCart.length === 0) {
            cartItemsList.innerHTML = '<li class="empty-message">سلتك فارغة.</li>';
        } else {
            shoppingCart.forEach(item => {
                // إزالة أي رموز عملة والتحويل إلى رقم
                const priceText = item.price.replace(/[^\d.]/g, ''); 
                const price = parseFloat(priceText);
                total += isNaN(price) ? 0 : price; 

                const listItem = document.createElement('li');
                // 👈 تم تصحيح علامات الاقتباس المائلة العكسية ()
                listItem.innerHTML =` <span>${item.name}</span> <span>${item.price}</span>`;
                cartItemsList.appendChild(listItem);
            });
        }
        
        // 👈 تم تصحيح علامات الاقتباس المائلة العكسية ()
        cartTotalAmount.textContent = `$${total.toFixed(2)}`;
        cartLink.textContent =` Cart (${shoppingCart.length})`;
    }

    // وظيفة إضافة العناصر إلى السلة
    buyButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const productCard = event.target.closest('.product-card');
            
            if (productCard) {
                const productName = productCard.querySelector('h3').textContent.trim();
                const productPrice = productCard.querySelector('.price').textContent.trim();
                
                shoppingCart.push({
                    name: productName,
                    price: productPrice
                });
                
                renderCartItems(); 
                console.log('${productName}');
            }
        });
    });

    // ربط النقر على رابط Cart لعرض السلة
    cartLink.addEventListener('click', (e) => {
        e.preventDefault(); 
        toggleCartDropdown();
    });

    // ===============================================
    // 1. الوظيفة الجديدة لزر "Proceed to Checkout" (الانتقال للدفع)
    // ===============================================
    if (checkoutButton) {
        checkoutButton.addEventListener('click', () => {
            if (shoppingCart.length === 0) {
                alert('لا يمكن متابعة عملية الدفع. سلة المشتريات فارغة!');
                return;
            }
            
            // إخفاء السلة المنبثقة
            toggleCartDropdown();
            
            // الانتقال (Scroll) إلى قسم الدفع باستخدام الـ ID
            const targetSection = document.getElementById('contact-us-section');
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            } else {
                alert('الرجاء التأكد من إضافة id="contact-us-section" لنموذج الدفع في ملف HTML.');
            }
        });
    };
    // 2. تعديل وظيفة نموذج "ادفع الآن"
    // ===============================================
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault(); // منع إرسال النموذج الافتراضي
            
            // 1. إظهار رسالة الدفع
            alert('تمت عملية الحجز سوف يصلك طلبك قريبا');
            
            // 2. تصفير السلة
            shoppingCart = [];
            
            // 3. تحديث واجهة المستخدم لتعكس تصفير السلة
            renderCartItems();
            
            // 4. تفريغ حقول النموذج بعد "الدفع"
            contactForm.reset(); 
        });
    }
});