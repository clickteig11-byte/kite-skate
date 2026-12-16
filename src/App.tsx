import { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { DeckShowcase } from './components/DeckShowcase';
import { SpecAndCraft } from './components/SpecAndCraft';
import { ApparelSection } from './components/ApparelSection';
import { Footer } from './components/Footer';
import { DeckQuickViewModal } from './components/DeckQuickViewModal';
import { BagDrawer } from './components/BagDrawer';
import {
  ApparelProduct,
  CartItem,
  DeckProduct,
  GRIP_OPTIONS,
  GripOption,
} from './data/products';

export function App() {
  const [selectedDeck, setSelectedDeck] = useState<DeckProduct | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [bagItems, setBagItems] = useState<CartItem[]>([]);

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const upsertBagItem = (newItem: Omit<CartItem, 'quantity'>) => {
    setBagItems((prev) => {
      const existing = prev.find((i) => i.uid === newItem.uid);
      if (existing) {
        return prev.map((i) =>
          i.uid === newItem.uid ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...newItem, quantity: 1 }];
    });
    setBagOpen(true);
  };

  const handleQuickAddDeck = (deck: DeckProduct) => {
    const defaultGrip = GRIP_OPTIONS[1]; // Black Mob Grip (Free)
    upsertBagItem({
      uid: `${deck.id}-${deck.defaultSize}-${defaultGrip.id}-deck`,
      id: deck.id,
      name: deck.name,
      image: deck.image,
      size: deck.defaultSize,
      grip: 'BLACK MOB GRIP',
      isComplete: false,
      unitPrice: deck.price,
      accentColor: deck.accentColor,
    });
  };

  const handleModalAddToBag = ({
    deck,
    size,
    grip,
    isComplete,
    unitPrice,
  }: {
    deck: DeckProduct;
    size: string;
    grip: GripOption;
    isComplete: boolean;
    unitPrice: number;
  }) => {
    upsertBagItem({
      uid: `${deck.id}-${size}-${grip.id}-${isComplete ? 'complete' : 'deck'}`,
      id: deck.id,
      name: deck.name,
      image: deck.image,
      size,
      grip: grip.label.split(' (')[0],
      isComplete,
      unitPrice,
      accentColor: deck.accentColor,
    });
    setSelectedDeck(null);
  };

  const handleAddApparel = (item: ApparelProduct, size: string) => {
    upsertBagItem({
      uid: `${item.id}-${size}`,
      id: item.id,
      name: item.name,
      image: item.image,
      size,
      unitPrice: item.price,
      accentColor: item.accent,
    });
  };

  const handleUpdateQty = (uid: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.uid === uid ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (uid: string) => {
    setBagItems((prev) => prev.filter((item) => item.uid !== uid));
  };

  const scrollToDecks = () => {
    const el = document.getElementById('decks');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#DFDFDC] text-[#0D0D0D]">
      <HeroSection
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
        onShopDecks={scrollToDecks}
        onSelectDeck={(deck) => setSelectedDeck(deck)}
      />

      <main>
        <DeckShowcase
          onSelectDeck={(deck) => setSelectedDeck(deck)}
          onQuickAdd={handleQuickAddDeck}
        />
        <SpecAndCraft />
        <ApparelSection onAddApparel={handleAddApparel} />
      </main>

      <Footer />

      <DeckQuickViewModal
        deck={selectedDeck}
        onClose={() => setSelectedDeck(null)}
        onAddToBag={handleModalAddToBag}
      />

      <BagDrawer
        isOpen={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClearBag={() => setBagItems([])}
      />
    </div>
  );
}

export default App;
