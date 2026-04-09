/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Plus, Upload, X } from 'lucide-react';
import { ShoppingEntry, PLATFORMS, PAYMENT_METHODS, Platform, PaymentMethod, EntryStatus } from '@/src/types';

interface EntryFormProps {
  onAdd: (entry: Omit<ShoppingEntry, 'id' | 'createdAt'>) => void;
}

export function EntryForm({ onAdd }: EntryFormProps) {
  const [open, setOpen] = useState(false);
  const [itemName, setItemName] = useState('');
  const [brand, setBrand] = useState('');
  const [platform, setPlatform] = useState<Platform>('淘寶');
  const [customPlatform, setCustomPlatform] = useState('');
  const [price, setPrice] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('行動支付');
  const [paymentDetail, setPaymentDetail] = useState('');
  const [status, setStatus] = useState<EntryStatus>('Pending');
  const [imageUrl, setImageUrl] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName || !price) return;

    onAdd({
      itemName,
      brand: brand || undefined,
      platform,
      customPlatform: platform === '其他' ? customPlatform : undefined,
      price: parseFloat(price),
      paymentMethod,
      paymentDetail: ['信用卡', '行動支付', '轉帳'].includes(paymentMethod) ? paymentDetail : undefined,
      status,
      imageUrl: imageUrl || undefined,
    });

    // Reset form
    setItemName('');
    setBrand('');
    setPlatform('淘寶');
    setCustomPlatform('');
    setPrice('');
    setPaymentMethod('行動支付');
    setPaymentDetail('');
    setStatus('Pending');
    setImageUrl('');
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="rounded-full h-12 px-6 shadow-lg hover:shadow-xl transition-all">
          <Plus className="mr-2 h-5 w-5" /> 新增項目
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] max-h-[90vh] flex flex-col p-0 overflow-hidden">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="font-display text-2xl">新增敗家記錄</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="itemName">物品名稱 *</Label>
            <Input
              id="itemName"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              placeholder="例如：iPhone 15 Pro"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="brand">品牌 (選填)</Label>
            <Input
              id="brand"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="例如：Apple"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="platform">購買平台</Label>
              <Select value={platform} onValueChange={(v) => setPlatform(v as Platform)}>
                <SelectTrigger>
                  <SelectValue placeholder="選擇平台" />
                </SelectTrigger>
                <SelectContent>
                  {PLATFORMS.map((p) => (
                    <SelectItem key={p} value={p}>
                      {p}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">價格 *</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0.00"
                required
              />
            </div>
          </div>
          {platform === '其他' && (
            <div className="space-y-2">
              <Label htmlFor="customPlatform">商店/平台名稱 *</Label>
              <Input
                id="customPlatform"
                value={customPlatform}
                onChange={(e) => setCustomPlatform(e.target.value)}
                placeholder="請輸入商店或平台名稱"
                required
              />
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="paymentMethod">付款方式</Label>
            <Select value={paymentMethod} onValueChange={(v) => setPaymentMethod(v as PaymentMethod)}>
              <SelectTrigger>
                <SelectValue placeholder="選擇方式" />
              </SelectTrigger>
              <SelectContent>
                {PAYMENT_METHODS.map((m) => (
                  <SelectItem key={m} value={m}>
                    {m}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {['信用卡', '行動支付', '轉帳'].includes(paymentMethod) && (
            <div className="space-y-2">
              <Label htmlFor="paymentDetail">
                {paymentMethod === '信用卡' && '銀行名稱 *'}
                {paymentMethod === '行動支付' && '營運商 (如支付寶/微信) *'}
                {paymentMethod === '轉帳' && '轉帳方式 (如轉數快/FPS) *'}
              </Label>
              <Input
                id="paymentDetail"
                value={paymentDetail}
                onChange={(e) => setPaymentDetail(e.target.value)}
                placeholder={
                  paymentMethod === '信用卡' ? '例如：匯豐銀行' :
                  paymentMethod === '行動支付' ? '例如：支付寶' : '例如：轉數快 / FPS'
                }
                required
              />
            </div>
          )}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="status">初始狀態</Label>
              <Select value={status} onValueChange={(v) => setStatus(v as EntryStatus)}>
                <SelectTrigger>
                  <SelectValue placeholder="選擇狀態" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Pending">猶豫中 (潛在支出)</SelectItem>
                  <SelectItem value="Purchased">已購買 (總花費)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label>物品照片</Label>
            <div className="flex flex-col gap-3">
              <div className="flex gap-2">
                <Button 
                  type="button" 
                  variant="outline" 
                  className="w-full border-dashed h-20 flex flex-col gap-1"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="h-5 w-5" />
                  <span className="text-xs">上傳本地照片</span>
                </Button>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept="image/*" 
                  onChange={handleFileChange} 
                />
              </div>
              
              <div className="relative group">
                <Input
                  id="imageUrl"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="或貼上圖片網址..."
                  className="pr-10"
                />
                {imageUrl && (
                  <button 
                    type="button" 
                    onClick={() => setImageUrl('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {imageUrl && (
                <div className="relative aspect-square max-w-[160px] mx-auto rounded-lg overflow-hidden border bg-muted">
                  <img
                    src={imageUrl}
                    alt="Preview"
                    className="object-cover w-full h-full"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </div>
              )}
            </div>
          </div>
          <div className="pt-4 pb-2">
            <Button type="submit" className="w-full">確認新增</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
