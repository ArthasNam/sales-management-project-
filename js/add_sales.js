
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('add-sales-form');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = new FormData(form);
            const newRecord = {
                supplier: formData.get('supplier'),
                delivery_date: formData.get('delivery_date'),
                scheduled_payment_date: formData.get('scheduled_payment_date'),
                category: formData.get('category'),
                product: formData.get('product'),
                unit_price_vat_excl: parseFloat(formData.get('unit_price_vat_excl')),
                quantity_kg: parseFloat(formData.get('quantity_kg')),
            };

            // Calculate amounts
            const amount_vat_excl = newRecord.unit_price_vat_excl * newRecord.quantity_kg;
            const amount_vat_incl = amount_vat_excl * 1.1;

            newRecord.amount_vat_excl = amount_vat_excl;
            newRecord.amount_vat_incl = Math.round(amount_vat_incl);

            // For demonstration, we'll log the new record to the console.
            // In a real application, you would send this to a server or update the UI.
            console.log('New Record:', newRecord);

            // Optionally, you can add the new record to the salesData object
            // Note: This will only persist for the current session unless you use localStorage
            salesData.records.push(newRecord);
            
            alert('신규 매출이 등록되었습니다. (콘솔에서 확인 가능)');
            
            form.reset();
        });
    }
});
