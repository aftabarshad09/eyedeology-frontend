// import React, { useEffect, useState } from 'react';
// import { get, post, put, remove } from '../../api';
// import ProductForm from './ProductForm';
// import './style-seller/products.css';

// export default function ProductsS() {
//   const [items, setItems] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [editing, setEditing] = useState(null);
//   const [showForm, setShowForm] = useState(false);

//   useEffect(()=>{ fetchList(); }, []);

//   async function fetchList() {
//     setLoading(true);
//     try {
//       const res = await get('/products');
//       if (res.items) setItems(res.items);
//       else setItems(res || []);
//     } catch(e) {
//       console.error(e);
//     } finally { setLoading(false); }
//   }

//   function openNew() { setEditing(null); setShowForm(true); }
//   function openEdit(p) { setEditing(p); setShowForm(true); }
// async function handleDelete(p) {
//   if (!window.confirm('Delete this product?')) return;
//   try {
//     await remove(`/admin/products/${p.id}`);
//     fetchList();
//   } catch(e){ window.alert('Delete failed'); }
// }

// async function handleSave(data) {
//   try {
//     if (editing) {
//       await put(`/admin/products/${editing.id}`, data);
//     } else {
//       await post('/admin/products', data);
//     }
//     setShowForm(false);
//     fetchList();
//   } catch (err) {
//     window.alert('Save failed: ' + (err.message || JSON.stringify(err)));
//   }
// }


//   return (
//     <div className="products-root">
//       <div className="products-header">
//         <h2><i className="fas fa-box-open"></i> Products</h2>
//         <div>
//           <button className="btn-primary" onClick={openNew}><i className="fas fa-plus"></i> Add Product</button>
//         </div>
//       </div>

//       {loading ? <div>Loading...</div> :
//         <table className="products-table">
//           <thead><tr><th>ID</th><th>Image</th><th>Name</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
//           <tbody>
//             {items.map(p => (
//               <tr key={p.id}>
//                 <td>{p.id}</td>
//                 <td><img src={p.image_url} alt="thumb" className="thumb" /></td>
//                 <td>{p.name}{p.collection === 'new' && <span className="badge">New</span>}</td>
//                 <td>{p.price}</td>
//                 <td>{p.stock}</td>
//                 <td>
//                   <button className="btn-ghost" onClick={()=>openEdit(p)}><i className="fas fa-edit"></i></button>
//                   <button className="btn-danger" onClick={()=>handleDelete(p)}><i className="fas fa-trash"></i></button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       }

//       {showForm && <ProductForm initial={editing} onCancel={()=>setShowForm(false)} onSave={handleSave} />}
//     </div>
//   );
// }
