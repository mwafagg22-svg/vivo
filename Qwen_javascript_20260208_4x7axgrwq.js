// ==================== دوال مساعدة ====================

function formatSudaneseCurrency(amount) {
    return new Intl.NumberFormat('ar-SD', {
        style: 'currency',
        currency: 'SDG',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

function formatDateTime(date) {
    return date.toLocaleString('ar-SD', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    });
}

function updateTimestamp(elementId) {
    const now = new Date();
    document.getElementById(elementId).textContent = `🕐 ${formatDateTime(now)}`;
}

// ==================== جلب أسعار العملات ====================

async function fetchCurrencies() {
    try {
        // استخدام عدة مصادر للتأكد من الحصول على البيانات
        const sources = [
            'https://api.exchangerate-api.com/v4/latest/USD',
            'https://open.er-api.com/v6/latest/USD'
        ];

        let data = null;
        
        for (const source of sources) {
            try {
                const response = await fetch(source);
                if (response.ok) {
                    data = await response.json();
                    break;
                }
            } catch (error) {
                console.warn(`فشل المصدر: ${source}`);
            }
        }

        if (!data) {
            throw new Error('فشل جميع مصادر العملات');
        }

        const container = document.getElementById('currencies');
        const grid = document.createElement('div');
        grid.className = 'price-grid';

        // العملات المهمة للسودان
        const importantCurrencies = [
            { code: 'USD', name: 'الدولار الأمريكي', flag: '🇺🇸' },
            { code: 'EUR', name: 'اليورو', flag: '🇪🇺' },
            { code: 'GBP', name: 'الجنيه الإسترليني', flag: '🇬🇧' },
            { code: 'SAR', name: 'الريال السعودي', flag: '🇸🇦' },
            { code: 'AED', name: 'الدرهم الإماراتي', flag: '🇦🇪' },
            { code: 'EGP', name: 'الجنيه المصري', flag: '🇪🇬' },
            { code: 'QAR', name: 'الريال القطري', flag: '🇶🇦' },
            { code: 'KWD', name: 'الدينار الكويتي', flag: '🇰🇼' }
        ];

        importantCurrencies.forEach(curr => {
            const rate = data.rates[curr.code];
            if (rate) {
                const item = document.createElement('div');
                item.className = 'price-item';
                item.innerHTML = `
                    <div>
                        <div class="price-name">${curr.flag} ${curr.name}</div>
                        <div class="price-change">1 USD = ${rate.toFixed(2)} ${curr.code}</div>
                    </div>
                    <div class="price-value">${rate.toFixed(2)}</div>
                `;
                grid.appendChild(item);
            }
        });

        container.innerHTML = '';
        container.appendChild(grid);
        updateTimestamp('currency-update');

    } catch (error) {
        document.getElementById('currencies').innerHTML = 
            '<p style="color: #ff6b6b; text-align: center;">❌ خطأ في تحميل أسعار العملات</p>';
        console.error('خطأ في جلب العملات:', error);
    }
}

// ==================== المنتجات الزراعية السودانية ====================

function showAgriculturalPrices() {
    const products = [
        { name: 'القمح', price: 180000, unit: 'جنيه/جوال 50كغ', change: '+2%' },
        { name: 'الذرة', price: 150000, unit: 'جنيه/جوال 50كغ', change: '+1.5%' },
        { name: 'السمسم', price: 350000, unit: 'جنيه/جوال 40كغ', change: '+3%' },
        { name: 'القطن', price: 280000, unit: 'جنيه/جوال 45كغ', change: '-1%' },
        { name: 'الفول السوداني', price: 220000, unit: 'جنيه/جوال 50كغ', change: '+2.5%' },
        { name: 'العدس', price: 200000, unit: 'جنيه/جوال 50كغ', change: '+1%' },
        { name: 'الحمص', price: 240000, unit: 'جنيه/جوال 50كغ', change: '+2%' },
        { name: 'البصل', price: 12000, unit: 'جنيه/كغ', change: '+5%' }
    ];

    const container = document.getElementById('agricultural');
    const grid = document.createElement('div');
    grid.className = 'price-grid';

    products.forEach(product => {
        const item = document.createElement('div');
        item.className = 'price-item';
        item.innerHTML = `
            <div>
                <div class="price-name">🌾 ${product.name}</div>
                <div class="price-change">${product.unit} ${product.change ? `(${product.change})` : ''}</div>
            </div>
            <div class="price-value">${formatSudaneseCurrency(product.price)}</div>
        `;
        grid.appendChild(item);
    });

    container.innerHTML = '';
    container.appendChild(grid);
    updateTimestamp('agricultural-update');
}

// ==================== المنتجات الحيوانية السودانية ====================

function showAnimalPrices() {
    const products = [
        { name: 'لحم الضأن', price: 45000, unit: 'جنيه/كغ', change: '+3%' },
        { name: 'لحم البقر', price: 38000, unit: 'جنيه/كغ', change: '+2%' },
        { name: 'لحم الجمل', price: 32000, unit: 'جنيه/كغ', change: '+1.5%' },
        { name: 'الدجاج الحي', price: 18000, unit: 'جنيه/كغ', change: '+4%' },
        { name: 'الدجاج المذبوح', price: 22000, unit: 'جنيه/كغ', change: '+3.5%' },
        { name: 'البيض', price: 6000, unit: 'جنيه/طبق', change: '+5%' },
        { name: 'الحليب الطازج', price: 8000, unit: 'جنيه/لتر', change: '+2%' },
        { name: 'الجبن المحلي', price: 25000, unit: 'جنيه/كغ', change: '+1%' }
    ];

    const container = document.getElementById('animal');
    const grid = document.createElement('div');
    grid.className = 'price-grid';

    products.forEach(product => {
        const item = document.createElement('div');
        item.className = 'price-item';
        item.innerHTML = `
            <div>
                <div class="price-name">🐄 ${product.name}</div>
                <div class="price-change">${product.unit} ${product.change ? `(${product.change})` : ''}</div>
            </div>
            <div class="price-value">${formatSudaneseCurrency(product.price)}</div>
        `;
        grid.appendChild(item);
    });

    container.innerHTML = '';
    container.appendChild(grid);
    updateTimestamp('animal-update');
}

// ==================== أسعار الوقود ====================

function showFuelPrices() {
    const products = [
        { name: 'بنزين', price: 8000, unit: 'جنيه/جالون', change: 'ثابت' },
        { name: 'جازولين', price: 6500, unit: 'جنيه/جالون', change: 'ثابت' },
        { name: 'غاز طهي', price: 12000, unit: 'جنيه/اسطوانة', change: '+2%' },
        { name: 'مازوت', price: 5000, unit: 'جنيه/جالون', change: 'ثابت' }
    ];

    const container = document.getElementById('fuel');
    const grid = document.createElement('div');
    grid.className = 'price-grid';

    products.forEach(product => {
        const item = document.createElement('div');
        item.className = 'price-item';
        item.innerHTML = `
            <div>
                <div class="price-name">⛽ ${product.name}</div>
                <div class="price-change">${product.unit} ${product.change ? `(${product.change})` : ''}</div>
            </div>
            <div class="price-value">${formatSudaneseCurrency(product.price)}</div>
        `;
        grid.appendChild(item);
    });

    container.innerHTML = '';
    container.appendChild(grid);
    updateTimestamp('fuel-update');
}

// ==================== التحديث التلقائي كل ساعة ====================

function setupAutoRefresh() {
    // التحديث الفوري عند التحميل
    fetchCurrencies();
    showAgriculturalPrices();
    showAnimalPrices();
    showFuelPrices();

    // التحديث التلقائي كل ساعة (3600000 مللي ثانية)
    setInterval(() => {
        console.log('🔄 تحديث البيانات...');
        fetchCurrencies();
        showAgriculturalPrices();
        showAnimalPrices();
        showFuelPrices();
    }, 3600000); // كل ساعة

    // تحديث كل 5 دقائق للعملات فقط (لأنها تتغير بسرعة)
    setInterval(fetchCurrencies, 300000);
}

// ==================== تشغيل عند تحميل الصفحة ====================

document.addEventListener('DOMContentLoaded', () => {
    console.log('🇸🇩 لوحة أسعار السودان - جارٍ التحميل...');
    setupAutoRefresh();
});