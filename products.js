// نقوم بالاستماع لجميع أزرار "أضف إلى السلة"
const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

addToCartButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        // نمنع السلوك الافتراضي للزر
        event.preventDefault(); 
        
        // الحصول على اسم المنتج من البطاقة
        const card = event.target.closest('.product-card');
        const productName = card.querySelector('h3').innerText;

        // هنا يمكنك إضافة منطق سلة التسوق
        console.log(`تم إضافة المنتج: ${productName} إلى السلة.`);
        
        alert(`تمت إضافة ${productName} إلى السلة بنجاح!`);
    });
});