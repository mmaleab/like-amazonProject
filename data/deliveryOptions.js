// data/deliveryOptions.js
export const deliveryOptions = [
  {
    id: '1',
    deliveryDays: 7,
    priceCents: 0
  },
  {
    id: '2',
    deliveryDays: 3,
    priceCents: 499
  },
  {
    id: '3',
    deliveryDays: 0, // نفس اليوم
    priceCents: 999
  }
];

// ترجع خيار التوصيل حسب الـ id، وإن ما لقت ترجع أول خيار كافتراضي
export function getDeliveryOption(deliveryOptionId) {
  const id = String(deliveryOptionId);
  return deliveryOptions.find(opt => opt.id === id) || deliveryOptions[0];
}
