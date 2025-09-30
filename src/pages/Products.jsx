import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { ShoppingCart, Search, Sparkles } from 'lucide-react';
import { products } from '../lib/api';
import { useCart } from '../contexts/CartContext';

const Products = () => {
  const [productList, setProductList] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await products.getAll();
        setProductList(data);
        setFilteredProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    const filtered = productList.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (product.description && product.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    setFilteredProducts(filtered);
  }, [searchTerm, productList]);

  const handleAddToCart = async (productId) => {
    const result = await addToCart(productId, 1);
    if (result.success) {
      console.log('Produto adicionado ao carrinho!');
    } else {
      console.error('Erro ao adicionar ao carrinho:', result.error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
          <Sparkles className="h-10 w-10 text-purple-600" />
          Nossos Produtos
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Descubra nossa coleção completa de essências aromatizantes premium. 
          Cada produto é cuidadosamente selecionado para proporcionar experiências únicas.
        </p>
      </div>

      {/* Barra de Pesquisa */}
      <div className="max-w-md mx-auto mb-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            type="text"
            placeholder="Pesquisar produtos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, index) => (
            <Card key={index} className="animate-pulse">
              <div className="h-48 bg-gray-200 rounded-t-lg"></div>
              <CardContent className="p-4">
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded mb-4"></div>
                <div className="h-6 bg-gray-200 rounded w-20"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <>
          {filteredProducts.length > 0 ? (
            <>
              <div className="text-center mb-6">
                <p className="text-gray-600">
                  {searchTerm ? `${filteredProducts.length} produto(s) encontrado(s) para "${searchTerm}"` : `${filteredProducts.length} produto(s) disponível(is)`}
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <Card key={product.id} className="hover:shadow-lg transition-shadow">
                    <div className="h-48 bg-gradient-to-br from-purple-100 to-pink-100 rounded-t-lg flex items-center justify-center">
                      {product.images && product.images.length > 0 ? (
                        <img 
                          src={product.images[0].image_url} 
                          alt={product.name}
                          className="w-full h-full object-cover rounded-t-lg"
                        />
                      ) : (
                        <Sparkles className="h-16 w-16 text-purple-400" />
                      )}
                    </div>
                    <CardHeader>
                      <CardTitle className="text-lg line-clamp-1">{product.name}</CardTitle>
                      <CardDescription className="line-clamp-2">
                        {product.description || 'Essência aromatizante de alta qualidade'}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between mb-4">
                        <Badge variant="secondary" className="text-lg font-semibold">
                          R$ {product.price.toFixed(2)}
                        </Badge>
                        {product.stock > 0 ? (
                          <Badge variant="outline" className="text-green-600">
                            {product.stock} em estoque
                          </Badge>
                        ) : (
                          <Badge variant="destructive">
                            Esgotado
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button 
                        className="w-full" 
                        onClick={() => handleAddToCart(product.id)}
                        disabled={product.stock === 0}
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        {product.stock === 0 ? 'Esgotado' : 'Adicionar ao Carrinho'}
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <Search className="h-24 w-24 text-gray-300 mx-auto mb-4" />
              <h2 className="text-2xl font-semibold text-gray-600 mb-4">
                {searchTerm ? 'Nenhum produto encontrado' : 'Nenhum produto disponível'}
              </h2>
              <p className="text-gray-500 mb-8">
                {searchTerm 
                  ? `Não encontramos produtos para "${searchTerm}". Tente pesquisar por outros termos.`
                  : 'Não há produtos cadastrados no momento.'
                }
              </p>
              {searchTerm && (
                <Button onClick={() => setSearchTerm('')}>
                  Limpar pesquisa
                </Button>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Products;

