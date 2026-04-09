/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { ShoppingEntry, PLATFORMS, Platform } from '@/src/types';
import { SummaryCards } from '@/src/components/SummaryCards';
import { EntryForm } from '@/src/components/EntryForm';
import { ShoppingList } from '@/src/components/ShoppingList';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ShoppingCart, Filter, ArrowUpDown } from 'lucide-react';
import { motion } from 'motion/react';

const STORAGE_KEY = 'shopping_wishlist_entries';

export default function App() {
  const [entries, setEntries] = useState<ShoppingEntry[]>([]);
  const [filterStatus, setFilterStatus] = useState<'All' | 'Pending' | 'Purchased'>('All');
  const [filterPlatform, setFilterPlatform] = useState<Platform | 'All'>('All');
  const [filterBrand, setFilterBrand] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'Newest' | 'PriceHigh' | 'PriceLow'>('Newest');

  // Load from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setEntries(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved entries', e);
      }
    }
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  const addEntry = (newEntry: Omit<ShoppingEntry, 'id' | 'createdAt'>) => {
    const entry: ShoppingEntry = {
      ...newEntry,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    };
    setEntries((prev) => [entry, ...prev]);
  };

  const toggleStatus = (id: string) => {
    setEntries((prev) =>
      prev.map((e) =>
        e.id === id ? { ...e, status: e.status === 'Pending' ? 'Purchased' : 'Pending' } : e
      )
    );
  };

  const deleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const allBrands = useMemo(() => {
    const brands = new Set<string>();
    entries.forEach(e => {
      if (e.brand) brands.add(e.brand);
    });
    return Array.from(brands).sort();
  }, [entries]);

  const filteredAndSortedEntries = useMemo(() => {
    let result = [...entries];

    // Filter by status
    if (filterStatus !== 'All') {
      result = result.filter((e) => e.status === filterStatus);
    }

    // Filter by platform
    if (filterPlatform !== 'All') {
      result = result.filter((e) => e.platform === filterPlatform);
    }

    // Filter by brand
    if (filterBrand !== 'All') {
      result = result.filter((e) => e.brand === filterBrand);
    }

    // Sort
    result.sort((a, b) => {
      if (sortBy === 'Newest') return b.createdAt - a.createdAt;
      if (sortBy === 'PriceHigh') return b.price - a.price;
      if (sortBy === 'PriceLow') return a.price - b.price;
      return 0;
    });

    return result;
  }, [entries, filterStatus, filterPlatform, sortBy]);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-bottom border-border/50">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <ShoppingCart className="h-5 w-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-display font-bold tracking-tight">敗家清單</h1>
          </div>
          <EntryForm onAdd={addEntry} />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 pt-8">
        {/* Summary Section */}
        <SummaryCards entries={entries} />

        {/* Filters & List Section */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <Tabs value={filterStatus} onValueChange={(v) => setFilterStatus(v as any)} className="w-full md:w-auto">
              <TabsList className="grid grid-cols-3 w-full md:w-[300px]">
                <TabsTrigger value="All">全部</TabsTrigger>
                <TabsTrigger value="Pending">猶豫中</TabsTrigger>
                <TabsTrigger value="Purchased">已購買</TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 bg-muted/50 px-3 py-1.5 rounded-lg">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <Select value={filterPlatform} onValueChange={(v) => setFilterPlatform(v as any)}>
                  <SelectTrigger className="border-none bg-transparent shadow-none h-auto p-0 focus:ring-0 w-[100px]">
                    <SelectValue placeholder="平台" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">所有平台</SelectItem>
                    {PLATFORMS.map((p) => (
                      <SelectItem key={p} value={p}>
                        {p}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2 bg-muted/50 px-3 py-1.5 rounded-lg">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <Select value={filterBrand} onValueChange={(v) => setFilterBrand(v)}>
                  <SelectTrigger className="border-none bg-transparent shadow-none h-auto p-0 focus:ring-0 w-[100px]">
                    <SelectValue placeholder="品牌" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">所有品牌</SelectItem>
                    {allBrands.map((b) => (
                      <SelectItem key={b} value={b}>
                        {b}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center gap-2 bg-muted/50 px-3 py-1.5 rounded-lg">
                <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
                <Select value={sortBy} onValueChange={(v) => setSortBy(v as any)}>
                  <SelectTrigger className="border-none bg-transparent shadow-none h-auto p-0 focus:ring-0 w-[100px]">
                    <SelectValue placeholder="排序" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Newest">最新優先</SelectItem>
                    <SelectItem value="PriceHigh">價格高到低</SelectItem>
                    <SelectItem value="PriceLow">價格低到高</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <ShoppingList
              entries={filteredAndSortedEntries}
              onToggleStatus={toggleStatus}
              onDelete={deleteEntry}
            />
          </motion.div>
        </div>
      </main>

      {/* Footer Decoration */}
      <footer className="mt-20 py-10 border-t border-border/50 text-center text-muted-foreground text-sm">
        <p>© 2026 敗家清單 • 聰明消費，快樂生活</p>
      </footer>
    </div>
  );
}

