import { useState } from "react"
import productsData from "../all data/product"

function Products() {

  const [products, setProducts] = useState(productsData)
  const [editId, setEditId] = useState(null)
  const [editName, setEditName] = useState("")
  const [editPrice, setEditPrice] = useState("")

  function deleteProduct(id) {
    const updatedProducts = products.filter((item) => item.id !== id)
    setProducts(updatedProducts)
  }

  function startEdit(product) {
    setEditId(product.id)
    setEditName(product.name)
    setEditPrice(product.price)
  }

  function saveEdit(id) {
    const updatedProducts = products.map((item) =>
      item.id === id
        ? { ...item, name: editName, price: editPrice }
        : item
    )

    setProducts(updatedProducts)
    setEditId(null)
  }

  return (

    <div>

      <h1>Products</h1>

      <table>

        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {products.map((item) => (

            <tr key={item.id}>

              <td>
                {editId === item.id ? (
                  <input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                  />
                ) : (
                  item.name
                )}
              </td>

              <td>
                {editId === item.id ? (
                  <input
                    value={editPrice}
                    onChange={(e) => setEditPrice(e.target.value)}
                  />
                ) : (
                  `₹${item.price}`
                )}
              </td>

              <td>{item.stock}</td>

              <td>

                {editId === item.id ? (
                  <button onClick={() => saveEdit(item.id)}>Save</button>
                ) : (
                  <button onClick={() => startEdit(item)}>Edit</button>
                )}

                <button onClick={() => deleteProduct(item.id)}>
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  )

}

export default Products