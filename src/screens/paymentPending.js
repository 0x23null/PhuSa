import { stackedBrand } from '../brand/index.js';

export const paymentPending = (stepId, amountId) => `
  <section id="${stepId}" hidden role="status" class="payment-pending">
    <div class="payment-orbit" aria-hidden="true">
      <div class="payment-coin">${stackedBrand}</div>
    </div>
    <h2 class="font-display">Đang xác nhận thanh toán</h2>
    <p class="tabular-nums" id="${amountId}"></p>
  </section>`;
