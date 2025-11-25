# Price Range Updates - TODO

## ✅ Completed:
- `/components/EnhancedSpecsheet.tsx` - All products updated to price ranges
- Toggle disabled state improved with white/grey colors
- `/components/EnhancedAIChat.tsx` - Samsung/Infinix comparison updated to ranges

## 🔄 Still Need Updates:

### Critical Files (Display Products):
1. `/components/Dashboard.tsx` - Trending products need price ranges
2. `/components/CommunityFeed.tsx` - Remove marketplace posts (price drops, stock alerts)
3. `/components/HomePage.tsx` - Update any price displays
4. `/components/DealsPage.tsx` - Update to price ranges (rename to Price Tracking page)
5. `/components/CAREEnhancedSavedItems.tsx` - Update saved product prices
6. `/components/SavedItemsPage.tsx` - Update saved product prices
7. `/components/WishlistPage.tsx` - Update wishlist prices, remove "in stock" logic
8. `/components/CategoryDetailPage.tsx` - Update category product prices
9. `/components/BrandDetailPage.tsx` - Update brand product prices  
10. `/components/ProductDetailPage.tsx` - Update detail page pricing display
11. `/components/UniversalSearch.tsx` - Update search result prices
12. `/components/Specsheet.tsx` - Update older specsheet prices

### Pattern for Price Updates:
- Single price: `"₨79,999"` → Range: `"₨75,000 - ₨82,000"`
- Add 5-10% variance for realistic ranges
- Example ranges:
  - Under ₨60k: ±5k variance
  - ₨60-150k: ±7-10k variance  
  - Over ₨150k: ±10-15k variance

### Remove These Elements:
- "In Stock" / "Out of Stock" / "Limited" badges
- `availability` properties
- `stores: []` arrays with store names
- "Available at:" store listings
- Community posts mentioning:
  - "Limited stock! Grab it"
  - "Price drop alert" with stock status
  - "DM for reservations"
  - Store-specific deals
  
### Replace With:
- Price ranges from online listings
- "View online listings" instead of "Find store"
- "Research options" language instead of "purchase"
- "Price tracking" instead of "deals"
