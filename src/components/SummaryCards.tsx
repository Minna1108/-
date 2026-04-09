/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Card, CardContent } from '@/components/ui/card';
import { ShoppingEntry } from '@/src/types';
import { Wallet, CreditCard, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

interface SummaryCardsProps {
  entries: ShoppingEntry[];
}

export function SummaryCards({ entries }: SummaryCardsProps) {
  const totalPurchased = entries
    .filter((e) => e.status === 'Purchased')
    .reduce((acc, curr) => acc + curr.price, 0);

  const potentialOutflow = entries
    .filter((e) => e.status === 'Pending')
    .reduce((acc, curr) => acc + curr.price, 0);

  const totalItems = entries.length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="bg-primary text-primary-foreground overflow-hidden relative">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium opacity-80 uppercase tracking-wider mb-1">總花費 (已購)</p>
                <h2 className="text-3xl font-display font-bold">
                  ${totalPurchased.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </h2>
              </div>
              <div className="p-2 bg-white/10 rounded-lg">
                <Wallet className="h-6 w-6" />
              </div>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-10">
              <Wallet className="h-24 w-24" />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="bg-secondary overflow-hidden relative border-none">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-1">潛在支出 (猶豫中)</p>
                <h2 className="text-3xl font-display font-bold text-foreground">
                  ${potentialOutflow.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </h2>
              </div>
              <div className="p-2 bg-primary/5 rounded-lg">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-5">
              <TrendingUp className="h-24 w-24" />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="bg-background border-2 border-dashed overflow-hidden relative">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-1">項目總數</p>
                <h2 className="text-3xl font-display font-bold text-foreground">
                  {totalItems} <span className="text-lg font-normal text-muted-foreground">件</span>
                </h2>
              </div>
              <div className="p-2 bg-muted rounded-lg">
                <CreditCard className="h-6 w-6 text-muted-foreground" />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
