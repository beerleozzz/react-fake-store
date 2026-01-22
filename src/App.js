import React, { useState, useEffect } from 'react';
import './style.css'; 

const ProductCard = ({ title, price, image, onAdd }) => {
  return (
    <div style={{ border: '1px solid #ddd', padding: '20px', margin: '10px', borderRadius: '8px', background: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '15px' }}>
        <img src={image} alt={title} style={{ height: '100px', objectFit: 'contain' }} />
      </div>
      <div>
        <h4 style={{ marginBottom: '10px', minHeight: '40px' }}>
            {title.length > 30 ? title.substring(0, 30) + '...' : title}
        </h4>
        <p style={{ color: 'green', fontWeight: 'bold', fontSize: '1.2rem' }}>${price}</p>
        <button onClick={onAdd} style={{ background: '#3498db', color: 'white', border: 'none', padding: '10px', width: '100%', borderRadius: '4px', cursor: 'pointer', marginTop: '10px' }}>
          ใส่ตะกร้า +
        </button>
      </div>
    </div>
  );
};

export default function App() {
  // 🔥 แก้ไขจุดที่ 1: โหลดค่าเริ่มต้นจาก localStorage (ถ้ามี)
  const [cartCount, setCartCount] = useState(() => {
    const saved = localStorage.getItem("myCart");
    // ถ้ามีค่า saved ให้แปลงเป็นตัวเลข (int) ถ้าไม่มีให้เป็น 0
    return saved !== null ? parseInt(saved) : 0;
  });

  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // 🔥 แก้ไขจุดที่ 2: เพิ่ม useEffect เพื่อคอย Save ค่าเมื่อ cartCount เปลี่ยน
  useEffect(() => {
    console.log("บันทึกค่าลงเครื่อง:", cartCount);
    localStorage.setItem("myCart", cartCount);
  }, [cartCount]); // ทำงานทุกครั้งที่ cartCount เปลี่ยน


  // useEffect ตัวเดิมสำหรับดึงข้อมูล API (ทำงานครั้งเดียวตอนเปิด)
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products?limit=6');
        const data = await response.json();
        setProducts(data);
        setIsLoading(false);
      } catch (error) {
        console.error("Error:", error);
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '20px', background: '#f8f9fa', minHeight: '100vh' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>🛍️ Fake Store Online</h1>
        <div style={{ background: '#333', color: 'white', padding: '10px 20px', borderRadius: '20px' }}>
           🛒 ตะกร้า: {cartCount} ชิ้น
        </div>
      </header>

      {isLoading ? (
        <div style={{ textAlign: 'center', marginTop: '50px', color: '#666' }}>
            <h2>⏳ กำลังโหลดสินค้า...</h2>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
          {products.map((item) => (
            <ProductCard 
              key={item.id} 
              title={item.title} 
              price={item.price}
              image={item.image}
              onAdd={() => setCartCount(cartCount + 1)} 
            />
          ))}
        </div>
      )}
    </div>
  );
}