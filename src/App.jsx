import {useState, useEffect} from 'react'
import { ChevronLeft, ChevronRight} from 'lucide-react'

export default function App () {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const fetchProducts = async () => {
    const res = await fetch(`https://dummyjson.com/products?limit=10&skip=${page * 10 - 10}`);
    const data = await res.json();

    if (data && data.products) {
      setProducts(data.products);
      setTotalPages(Math.ceil(data.total / 10));
    }
  }

  useEffect( () => {
    fetchProducts()
  }, [page]);

  return (
    <>
      <main className="bg-indigo-50/50 min-h-screen py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-extrabold text-indigo-950 mb-8 text-center tracking-tight">
            Explore Products
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((prod) => {
              return (
                <div 
                  key={prod.id} 
                  className="group bg-white border border-indigo-100/80 p-5 rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-square w-full rounded-xl overflow-hidden bg-slate-50 mb-4 border border-slate-100">
                      <img 
                        src={prod.thumbnail} 
                        alt={prod.title} 
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <h2 className="font-bold text-slate-800 text-base mb-1 line-clamp-1">
                      {prod.title}
                    </h2>
                    <p className="text-indigo-600 font-extrabold text-sm mb-2">
                      ${prod.price}
                    </p>
                    <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">
                      {prod.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="flex flex-row justify-center items-center gap-3 mx-auto my-5">
            <button 
              className="flex flex-row justify-center items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed border bg-indigo-300 text-amber-50 rounded-xl px-2 py-1 hover:bg-indigo-500 active:scale-95 transition-transform active:bg-indigo-600"
              disabled={ page === 1 }
              onClick={ () => setPage(page-1)}
            >
              <ChevronLeft size={24} className=""/>
              <span className="font-bold">Prev</span>
            </button>
            
            { 
              [Array.from({length: totalPages}, (_, idx) => {
                let pageNum = idx + 1
                return (
                  <div key={pageNum}>
                    <button 
                      className="flex flex-row justify-center items-center disabled:opacity-50 disabled:bg-indigo-400 disabled:text-amber-50 disabled:border rounded-md w-6 h-5 py-1 px-2 active:scale-95 transition-transform active:bg-indigo-600"
                      disabled={ page === pageNum}
                      value={pageNum}
                      onClick={ () => {
                        setPage(pageNum)
                      }}
                    >
                      {pageNum}
                    </button>
                  </div>
                )
              })]
            }

            <button 
              className="flex flex-row justify-center items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed border bg-indigo-300 text-amber-50 rounded-xl px-2 py-1 hover:bg-indigo-500 active:scale-95 transition-transform active:bg-indigo-600"
              disabled={ page === totalPages }
              onClick={ () => setPage(page + 1)}
            >
              <ChevronRight size={24} className="" />
              <span className="font-bold">Next</span>
            </button>
        </div>
      </main>
    </>
  )
}   