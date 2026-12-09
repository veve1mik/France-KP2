async function showServices() {
    const services = await readData('services');
    const cards = document.getElementById('cards');
    const form = cards.closest('form');
    const total = document.getElementById('total');
    const orderTotal = document.getElementById('order-total');
    const submit = document.getElementById('submit-order');
    const money = new Intl.NumberFormat('ru-RU');

    cards.innerHTML = services.map(service => `
        <article>
            ${service.image ? `<img class="service-photo" src="${service.image}" alt="${service.imageAlt || ''}" loading="lazy">` : ''}
            <h3>${service.title}</h3>
            <p>${service.format}, ${service.minutes} мин</p>
            <p>${service.description}</p>
            <p><b>${money.format(service.price)} ₽</b></p>
            <label>Количество
                <input type="number" name="qty_${service.code}" value="0"
                       min="0" max="20" required data-price="${service.price}">
            </label>
        </article>
    `).join('');
    const quantities = cards.querySelectorAll('input[type="number"]');

    function updateTotal() {
        let sum = 0;
        for (const input of quantities) {
            if (!input.validity.valid) {
                total.textContent = 'Укажите целое количество от 0 до 20.';
                orderTotal.value = '0';
                submit.disabled = true;
                return;
            }
            sum += input.valueAsNumber * Number(input.dataset.price);
        }
        total.textContent = `Итого: ${money.format(sum)} ₽`;
        orderTotal.value = String(sum);
        submit.disabled = sum === 0;
    }

    cards.addEventListener('input', updateTotal);
    form.addEventListener('reset', () => requestAnimationFrame(updateTotal));
    window.addEventListener('pageshow', updateTotal);
    updateTotal();
    document.getElementById('status').hidden = true;
}

showServices().catch(() => {
    document.getElementById('status').textContent = 'Услуги не загрузились. Обновите страницу.';
});
