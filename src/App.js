// 1. เพิ่ม useEffect เข้ามา
import React, { useState, useEffect } from 'react';
import './style.css'; 

// Component ย่อย (BookCard) ปรับปรุงให้รับรูปภาพ (image) เพิ่ม
const ProductCard = ({ title, price, image, onAdd }) => {
  return (
    <div style={{ border: '1px solid #ddd', padding: '20px', margin: '10px', borderRadius: '8px', background: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      
      {/* ส่วนแสดงรูปสินค้า */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '15px' }}>
        <img src={image} alt={title} style={{ height: '100px', objectFit: 'contain' }} />
      </div>

      <div>
        {/* ตัดชื่อสินค้าให้สั้นลงหน่อยถ้ามันยาวเกินไป */}
        <h4 style={{ marginBottom: '10px', minHeight: '40px' }}>
            {title.length > 30 ? title.substring(0, 30) + '...' : title}
        </h4>
        <p style={{ color: 'green', fontWeight: 'bold', fontSize: '1.2rem' }}>${price}</p>
        
        <button 
          onClick={onAdd} 
          style={{ background: '#3498db', color: 'white', border: 'none', padding: '10px', width: '100%', borderRadius: '4px', cursor: 'pointer', marginTop: '10px' }}
        >
          ใส่ตะกร้า +
        </button>
      </div>
    </div>
  );
};

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  
  // 🔥 State ใหม่ 2 ตัว:
  // 1. products: เอาไว้เก็บข้อมูลที่โหลดมา (เริ่มต้นเป็น Array ว่างๆ)
  const [products, setProducts] = useState([]);
  // 2. isLoading: เอาไว้เช็คว่า "กำลังโหลดอยู่ไหม" (เริ่มต้นเป็น true)
  const [isLoading, setIsLoading] = useState(true);

  // ----------------------------------------------------
  // 🔥 พระเอกของเรา: useEffect
  // ----------------------------------------------------
  useEffect(() => {
    // ฟังก์ชันสำหรับดึงข้อมูล
    const fetchData = async () => {
      try {
        // 1. โทรไปขอข้อมูลจาก Server
        const response = await fetch('https://fakestoreapi.com/products?limit=6');
        // 2. แปลงข้อมูลที่ได้ให้อ่านรู้เรื่อง (JSON)
        const data = await response.json();
        
        // 3. เอาข้อมูลยัดใส่ State แล้วบอกว่า "โหลดเสร็จแล้ว" (isLoading = false)
        setProducts(data);
        setIsLoading(false);
      } catch (error) {
        console.error("เกิดข้อผิดพลาดในการโหลด:", error);
        setIsLoading(false);
      }
    };

    // เรียกใช้ฟังก์ชันทันที
    fetchData();
  }, []); // ⚠️ วงเล็บ [] ตรงนี้สำคัญมาก! แปลว่า "ทำแค่ครั้งเดียวตอนเปิดเว็บ"

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '20px', background: '#f8f9fa', minHeight: '100vh' }}>
      
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>🛍️ Fake Store Online</h1>
        <div style={{ background: '#333', color: 'white', padding: '10px 20px', borderRadius: '20px' }}>
           🛒 ตะกร้า: {cartCount} ชิ้น
        </div>
      </header>

      {/* 🔥 Conditional Rendering: เช็คสถานะการโหลด */}
      {isLoading ? (
        // ถ้ากำลังโหลดอยู่ ให้แสดงข้อความนี้
        <div style={{ textAlign: 'center', marginTop: '50px', color: '#666' }}>
            <h2>⏳ กำลังโหลดสินค้าจาก Server...</h2>
            <p>รอแป๊บนะครับ กำลังดึงข้อมูลจริงมาให้</p>
        </div>
      ) : (
        // ถ้าโหลดเสร็จแล้ว ให้แสดงรายการสินค้า
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
          {products.map((item) => (
            <ProductCard 
              key={item.id} 
              title={item.title} 
              price={item.price}
              image={item.image} // ส่งรูปภาพไปด้วย
              onAdd={() => setCartCount(cartCount + 1)} 
            />
          ))}
        </div>
      )}

    </div>
  );
}