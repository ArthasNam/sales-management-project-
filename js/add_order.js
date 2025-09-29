
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('add-order-form');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = new FormData(form);
            const newOrder = {
                customer: formData.get('order-customer'),
                orderDate: formData.get('order-date'),
                product: formData.get('order-product'),
                quantity: parseFloat(formData.get('order-quantity')),
                expectedDeliveryDate: formData.get('order-delivery-date'),
                orderAmount: parseFloat(formData.get('order-amount')),
            };

            // For demonstration, log the new order to the console.
            console.log('New Order:', newOrder);

            alert('신규 수주가 등록되었습니다. (콘솔에서 확인 가능)');
            
            form.reset();
        });
    }
});
