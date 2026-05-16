const products = [
  { id: 1, name: "86 Diamonds", price: 1.99 },
  { id: 2, name: "172 Diamonds", price: 3.49, bonus: "+4" },
  { id: 3, name: "257 Diamonds", price: 4.99 },
  { id: 4, name: "344 Diamonds", price: 6.49, bonus: "+15" },
  { id: 5, name: "600 Diamonds", price: 10.99, bonus: "+60" },
  { id: 6, name: "1200 Diamonds", price: 21.50, bonus: "+150" },
  { id: 7, name: "2400 Diamonds", price: 42.00, bonus: "+300" },
];

const paymentMethods = ["ABA Bank", "Wing Money", "TrueMoney", "USDT (Crypto)", "PayPal"];

function renderProducts() {
  const grid = document.getElementById('diamond-grid');
  grid.innerHTML = products.map(p => `
    <div onclick="selectProduct(${p.id})" class="bg-gray-800 hover:bg-gray-700 card-hover cursor-pointer p-7 rounded-3xl border border-gray-700 hover:border-yellow-400 transition-all">
      <h3 class="text-2xl font-bold">${p.name}</h3>
      ${p.bonus ? `<p class="text-green-400">+${p.bonus} Bonus</p>` : ''}
      <p class="text-4xl font-bold text-yellow-400 mt-6">$${p.price}</p>
    </div>
  `).join('');
}

let selectedProduct = null;

function selectProduct(id) {
  selectedProduct = products.find(p => p.id === id);
  document.getElementById('selected-pack').innerHTML = `
    ${selectedProduct.name} - <span class="text-yellow-400">$${selectedProduct.price}</span>
  `;
  renderPaymentOptions();
  document.getElementById('order-modal').classList.remove('hidden');
}

function renderPaymentOptions() {
  const container = document.getElementById('payment-options');
  container.innerHTML = paymentMethods.map(method => `
    <div onclick="selectPayment(this)" class="payment-option border border-gray-700 hover:border-yellow-400 p-4 rounded-2xl cursor-pointer text-center">
      ${method}
    </div>
  `).join('');
}

function selectPayment(el) {
  document.querySelectorAll('.payment-option').forEach(e => e.classList.remove('bg-yellow-400', 'text-black'));
  el.classList.add('bg-yellow-400', 'text-black');
}

function closeModal() {
  document.getElementById('order-modal').classList.add('hidden');
}

function submitOrder() {
  const userId = document.getElementById('user-id').value.trim();
  const zoneId = document.getElementById('zone-id').value.trim();

  if (!userId || !zoneId) {
    alert("Please fill User ID and Zone ID");
    return;
  }

  alert(`✅ Order Successful!\n\nPackage: ${selectedProduct.name}\nPrice: $${selectedProduct.price}\nUser ID: ${userId}\nZone ID: ${zoneId}\n\nPlease send payment via chosen method.\nWe will top up within 5-10 minutes.`);
  closeModal();
}

// Initialize
renderProducts();