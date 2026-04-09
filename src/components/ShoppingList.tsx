/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShoppingEntry, Platform } from '@/src/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Trash2, ShoppingBag, Store, Globe, MoreHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ScrollArea } from '@/components/ui/scroll-area';

interface ShoppingListProps {
  entries: ShoppingEntry[];
  onToggleStatus: (id: string) => void;
  onDelete: (id: string) => void;
}

const getPlatformIcon = (platform: Platform) => {
  switch (platform) {
    case '淘寶':
    case '拼多多':
    case 'Amazon':
      return <Globe className="h-4 w-4" />;
    case '實體店':
    case '超市':
      return <Store className="h-4 w-4" />;
    default:
      return <ShoppingBag className="h-4 w-4" />;
  }
};

export function ShoppingList({ entries, onToggleStatus, onDelete }: ShoppingListProps) {
  if (entries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
        <ShoppingBag className="h-12 w-12 mb-4 opacity-20" />
        <p className="text-lg">目前沒有任何記錄，快去敗家吧！</p>
      </div>
    );
  }

  return (
    <ScrollArea className="h-[calc(100vh-350px)] pr-4">
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {entries.map((entry) => (
            <motion.div
              key={entry.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <Card className={`group transition-all duration-300 ${entry.status === 'Purchased' ? 'bg-muted/50 border-transparent' : 'hover:border-primary/50 shadow-sm hover:shadow-md'}`}>
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="flex items-center justify-center">
                    <Checkbox
                      checked={entry.status === 'Purchased'}
                      onCheckedChange={() => onToggleStatus(entry.id)}
                      className="h-6 w-6 rounded-full"
                    />
                  </div>

                  {entry.imageUrl && (
                    <div className="h-12 w-12 rounded-md overflow-hidden flex-shrink-0 border bg-muted">
                      <img
                        src={entry.imageUrl}
                        alt={entry.itemName}
                        className={`w-full h-full object-cover transition-all ${entry.status === 'Purchased' ? 'grayscale opacity-50' : ''}`}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className={`font-semibold truncate ${entry.status === 'Purchased' ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
                        {entry.itemName}
                      </h3>
                      {entry.brand && (
                        <Badge variant="outline" className="text-[10px] font-normal uppercase tracking-wider px-1.5 py-0">
                          {entry.brand}
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        {getPlatformIcon(entry.platform)}
                        {entry.platform === '其他' && entry.customPlatform ? entry.customPlatform : entry.platform}
                      </span>
                      <span>•</span>
                      <span>
                        {entry.paymentMethod}
                        {entry.paymentDetail && ` (${entry.paymentDetail})`}
                      </span>
                      <span>•</span>
                      <span>{new Date(entry.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="text-right flex flex-col items-end gap-1">
                    <p className={`font-display font-bold text-lg ${entry.status === 'Purchased' ? 'text-muted-foreground' : 'text-primary'}`}>
                      ${entry.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      {entry.status === 'Pending' && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 text-xs px-2"
                          onClick={() => onToggleStatus(entry.id)}
                        >
                          確認購買
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => onDelete(entry.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ScrollArea>
  );
}
