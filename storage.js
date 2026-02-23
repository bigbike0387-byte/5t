// storage.js
function getData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

function setData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
    window.dispatchEvent(new Event('storage'));
}

const initialMenus = [
    { id: "M01", name: "ข้าวผัดหมู", price: 50 },
    { id: "M02", name: "กะเพราไก่ไข่ดาว", price: 60 },
    { id: "M03", name: "ต้มยำกุ้ง", price: 120 },
    { id: "M04", name: "น้ำเปล่า", price: 15 }
];

function initApp() {
    if (getData('menus').length === 0) setData('menus', initialMenus);
    if (!localStorage.getItem('orders')) setData('orders', []);
    if (!localStorage.getItem('messages')) setData('messages', []);
    if (!localStorage.getItem('notifications')) setData('notifications', []);
}

initApp();

function getStatusStyle(status) {
    switch (status) {
        case 'waiting': return { color: 'gray', text: 'รอรับออเดอร์' };
        case 'cooking': return { color: 'orange', text: 'กำลังปรุง' };
        case 'ready': return { color: 'blue', text: 'รอเสิร์ฟ' };
        case 'served': return { color: 'green', text: 'เสิร์ฟแล้ว' };
        case 'paid': return { color: 'purple', text: 'ชำระเงินแล้ว' };
        default: return { color: 'black', text: 'ไม่ทราบสถานะ' };
    }
}
