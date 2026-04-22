// មុខងារសម្រាប់បន្ថែមទំនិញចូលកន្ត្រក
function addToCart(productName, price) {
    // ទាញយកកន្ត្រកចាស់ពី localStorage បើគ្មានទេបង្កើតជា Array ថ្មី []
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // បញ្ចូលទំនិញថ្មី
    cart.push({ name: productName, price: price });
    
    // រក្សាទុកត្រលប់ទៅកាន់ localStorage វិញ
    localStorage.setItem('cart', JSON.stringify(cart));
    
    updateCartCount();
    showToast("បានបញ្ចូល " + productName + " ទៅក្នុងកន្ត្រកដោយជោគជ័យ!");
}

// មុខងារសម្រាប់បង្ហាញសារ Toast Notification
function showToast(message) {
    let toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.innerText = message;
    document.body.appendChild(toast);

    // បង្ហាញសារ (Animation)
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);

    // លាក់សារវិញក្រោយ ៣ វិនាទី
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 300); // រង់ចាំ Animation លាក់ចប់
    }, 3000);
}

// មុខងារសម្រាប់បង្ហាញចំនួនទំនិញលើម៉ឺនុយ
function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let cartCountElement = document.getElementById('cartCount');
    if(cartCountElement) {
        cartCountElement.innerText = cart.length;
    }
}

// ដំណើរការរាប់ចំនួនទំនិញរាល់ពេលដែលទំព័រដើរចប់
document.addEventListener('DOMContentLoaded', updateCartCount);