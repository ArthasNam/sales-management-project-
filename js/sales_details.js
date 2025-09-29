
document.addEventListener('DOMContentLoaded', () => {
    const tableBody = document.querySelector('#sales-table tbody');

    if (tableBody) {
        salesData.records.forEach(record => {
            const row = document.createElement('tr');

            row.innerHTML = `
                <td>${record.supplier}</td>
                <td>${record.delivery_date}</td>
                <td>${record.scheduled_payment_date}</td>
                <td>${record.category}</td>
                <td>${record.product}</td>
                <td>${record.unit_price_vat_excl ? new Intl.NumberFormat('ko-KR').format(record.unit_price_vat_excl) + '원' : 'N/A'}</td>
                <td>${record.quantity_kg}</td>
                <td>${new Intl.NumberFormat('ko-KR').format(record.amount_vat_excl)}원</td>
                <td>${new Intl.NumberFormat('ko-KR').format(record.amount_vat_incl)}원</td>
            `;

            tableBody.appendChild(row);
        });
    }
});
