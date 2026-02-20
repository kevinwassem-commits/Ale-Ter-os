import React from 'react';
import { Product } from '../types';
import { FadeInSection } from './ui/FadeInSection';
import { Play } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onClick: (p: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  const isVideo = product.media && product.media.length > 0 
    ? product.media[0].type === 'video'
    : (product.videoUrl && product.image === product.videoUrl);

  return (
    <FadeInSection className="group cursor-pointer h-full flex justify-center">
      <div 
          className="flex flex-col h-full w-full max-w-[280px] rounded-xl overflow-hidden bg-[#f9f4ef] hover:shadow-lg transition-all duration-300"
          onClick={() => onClick(product)}
      >
          <div className="relative aspect-square overflow-hidden bg-black">
               {isVideo ? (
                 <div className="w-full h-full relative flex items-center justify-center">
                    <video 
                      src={product.image} 
                      className="w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                       <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full border border-white/30">
                          <Play size={24} className="text-white" fill="white" />
                       </div>
                    </div>
                 </div>
               ) : (
                 <img 
                   src={product.image} 
                   alt={product.name} 
                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                 />
               )}
               
               {product.badge && (
                 <span className="absolute top-2 left-2 bg-[#dcc8b0] text-[#3d3126] text-[8px] font-bold uppercase tracking-widest px-2 py-1 rounded-[4px] z-10 shadow-sm">
                   {product.badge}
                 </span>
               )}
          </div>

        <div className="p-5 flex flex-col flex-grow">
             <span className="text-[10px] font-medium text-[#8a7a6b] uppercase tracking-[0.15em] mb-1 font-sans">
               {product.category}
             </span>
             <h3 className="text-[16px] font-serif font-bold text-[#3e2f26] mb-1 leading-tight group-hover:text-[#c5a684] transition-colors">
               {product.name}
             </h3>
             <p className="text-[12px] text-[#6e6155] mb-2 leading-relaxed line-clamp-2 font-light">
               {product.description}
             </p>
             <div className="mt-auto">
                <span className={`text-[15px] font-bold tracking-tight ${product.priceOnRequest ? 'text-[#8c7b6d] text-sm uppercase' : 'text-[#3e2f26]'}`}>
                    {product.priceOnRequest ? 'Sob Consulta' : product.price}
                </span>
             </div>
        </div>
      </div>
    </FadeInSection>
  );
};

export default ProductCard;
