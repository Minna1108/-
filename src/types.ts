/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Platform = '淘寶' | '拼多多' | 'Amazon' | '實體店' | '超市' | '其他';

export type PaymentMethod = '現金' | '信用卡' | '行動支付' | '轉帳';

export type EntryStatus = 'Pending' | 'Purchased';

export interface ShoppingEntry {
  id: string;
  itemName: string;
  brand?: string;
  platform: Platform;
  customPlatform?: string;
  price: number;
  paymentMethod: PaymentMethod;
  paymentDetail?: string;
  status: EntryStatus;
  imageUrl?: string;
  createdAt: number;
}

export const PLATFORMS: Platform[] = ['淘寶', '拼多多', 'Amazon', '實體店', '超市', '其他'];
export const PAYMENT_METHODS: PaymentMethod[] = ['現金', '信用卡', '行動支付', '轉帳'];
