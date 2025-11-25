import { Search, Plus, X, Star, ExternalLink } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

interface Product {
  id: string;
  name: string;
  brand: string;
  image: string;
  price: string;
  rating: number;
  specs: {
    [category: string]: {
      [key: string]: string | number;
    };
  };
}

const mockProducts: Product[] = [
  {
    id: "1",
    name: "Samsung Galaxy A54 5G",
    brand: "Samsung",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=200&h=200&fit=crop",
    price: "₨89,999",
    rating: 4.3,
    specs: {
      Display: {
        "Screen Size": "6.4\"",
        "Resolution": "2340×1080",
        "Technology": "Super AMOLED",
        "Refresh Rate": "120Hz"
      },
      Performance: {
        "Processor": "Exynos 1380",
        "RAM": "8GB",
        "Storage": "256GB",
        "Expandable": "microSD up to 1TB"
      },
      Camera: {
        "Main": "50MP OIS",
        "Ultrawide": "12MP",
        "Macro": "5MP",
        "Front": "32MP"
      },
      Battery: {
        "Capacity": "5000mAh",
        "Charging": "25W Fast Charging",
        "Standby": "2-3 days",
        "Video": "18+ hours"
      }
    }
  },
  {
    id: "2",
    name: "Infinix Note 30 Pro",
    brand: "Infinix",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=200&h=200&fit=crop",
    price: "₨54,999",
    rating: 4.1,
    specs: {
      Display: {
        "Screen Size": "6.78\"",
        "Resolution": "2460×1080",
        "Technology": "AMOLED Curved",
        "Refresh Rate": "120Hz"
      },
      Performance: {
        "Processor": "MediaTek Dimensity 8050",
        "RAM": "8GB + 8GB Extended",
        "Storage": "256GB",
        "Expandable": "microSD up to 2TB"
      },
      Camera: {
        "Main": "108MP",
        "Ultrawide": "2MP",
        "Depth": "2MP",
        "Front": "32MP"
      },
      Battery: {
        "Capacity": "5000mAh",
        "Charging": "68W All-Round FastCharge",
        "Standby": "1-2 days",
        "Video": "15+ hours"
      }
    }
  },
  {
    id: "3",
    name: "Tecno Phantom V Flip",
    brand: "Tecno",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=200&h=200&fit=crop",
    price: "₨119,999",
    rating: 4.0,
    specs: {
      Display: {
        "Screen Size": "6.9\" Main + 1.32\" Cover",
        "Resolution": "2640×1080",
        "Technology": "LTPO AMOLED",
        "Refresh Rate": "120Hz"
      },
      Performance: {
        "Processor": "MediaTek Dimensity 8050",
        "RAM": "8GB",
        "Storage": "256GB",
        "Expandable": "Not Supported"
      },
      Camera: {
        "Main": "64MP",
        "Ultrawide": "13MP",
        "Depth": "2MP",
        "Front": "32MP"
      },
      Battery: {
        "Capacity": "4000mAh",
        "Charging": "45W Fast Charging",
        "Standby": "1 day",
        "Video": "12+ hours"
      }
    }
  }
];

export function Specsheet() {
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([mockProducts[0], mockProducts[1]]);
  const [searchTerm, setSearchTerm] = useState("");

  const removeProduct = (productId: string) => {
    setSelectedProducts(prev => prev.filter(p => p.id !== productId));
  };

  const addProduct = (product: Product) => {
    if (selectedProducts.length < 3 && !selectedProducts.find(p => p.id === product.id)) {
      setSelectedProducts(prev => [...prev, product]);
    }
  };

  const availableProducts = mockProducts.filter(p => 
    !selectedProducts.find(sp => sp.id === p.id) &&
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const allSpecs = selectedProducts.length > 0 
    ? Object.keys(selectedProducts[0].specs) 
    : [];

  return (
    <div className="py-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-black mb-1">Compare Products</h1>
        <p className="text-gray-600 text-sm">Side-by-side specs with Karachi pricing</p>
      </div>

      {/* Search & Add Products */}
      <Card className="bg-white border border-gray-200 p-4 mb-6 soft-glow">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <Input
              placeholder="Search Samsung, Infinix, Tecno..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 border-gray-200 bg-gray-50"
            />
          </div>
          <Badge variant="outline" className="text-sm border-gray-300 text-gray-600">
            {selectedProducts.length}/3 selected
          </Badge>
        </div>

        {/* Available Products */}
        {searchTerm && availableProducts.length > 0 && (
          <div className="mt-4 grid grid-cols-1 gap-3">
            {availableProducts.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border border-gray-200 hover:border-gray-300 cursor-pointer transition-all tap-target"
                onClick={() => addProduct(product)}
              >
                <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover" />
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-black">{product.name}</h4>
                  <p className="text-xs text-gray-500">{product.brand} • {product.price}</p>
                </div>
                <Plus size={16} className="text-gray-400" />
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Comparison Table */}
      {selectedProducts.length > 0 ? (
        <div className="space-y-4">
          {/* Product Headers - Mobile Stack */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {selectedProducts.map((product) => (
              <Card key={product.id} className="bg-white border border-gray-200 p-4 relative soft-glow">
                <button
                  onClick={() => removeProduct(product.id)}
                  className="absolute top-3 right-3 text-gray-400 hover:text-black transition-colors tap-target"
                >
                  <X size={16} />
                </button>
                <img src={product.image} alt={product.name} className="w-16 h-16 rounded-lg object-cover mx-auto mb-3" />
                <h3 className="text-center mb-1 font-medium text-black">{product.name}</h3>
                <p className="text-center text-gray-500 text-sm mb-2">{product.brand}</p>
                <div className="text-center">
                  <span className="text-black font-bold">{product.price}</span>
                  <div className="flex items-center justify-center gap-1 mt-1">
                    <Star size={12} className="fill-black text-black" />
                    <span className="text-sm text-gray-600">{product.rating}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Specifications - Mobile Optimized */}
          <div className="space-y-4">
            {allSpecs.map((category) => (
              <Card key={category} className="bg-white border border-gray-200 overflow-hidden soft-glow">
                <div className="bg-gray-50 p-4 border-b border-gray-200">
                  <h3 className="font-medium text-black">{category}</h3>
                </div>
                <div className="p-0">
                  {Object.keys(selectedProducts[0].specs[category]).map((spec) => (
                    <div key={spec} className="border-b border-gray-100 last:border-b-0">
                      <div className="p-3 bg-gray-50 border-b border-gray-100">
                        <span className="font-medium text-sm text-black">{spec}</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100">
                        {selectedProducts.map((product) => (
                          <div key={product.id} className="p-3">
                            <div className="text-xs text-gray-500 mb-1 md:hidden">{product.name}</div>
                            <span className="text-sm text-black">{product.specs[category][spec] || "N/A"}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <Button className="bg-black hover:bg-gray-800 text-white soft-glow tap-target">
              Save Comparison
            </Button>
            <Button variant="outline" className="border-gray-200 tap-target">
              <ExternalLink size={16} className="mr-2" />
              Share
            </Button>
          </div>
        </div>
      ) : (
        <Card className="bg-white border border-gray-200 p-8 text-center soft-glow">
          <h3 className="font-medium text-black mb-2">No products selected</h3>
          <p className="text-gray-600 mb-4">Search and add products above to start comparing</p>
          <Button 
            onClick={() => setSelectedProducts([mockProducts[0], mockProducts[1]])}
            className="bg-black hover:bg-gray-800 text-white soft-glow tap-target"
          >
            Load Sample Comparison
          </Button>
        </Card>
      )}
    </div>
  );
}