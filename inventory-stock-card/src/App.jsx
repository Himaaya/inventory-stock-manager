import { useState, useEffect } from "react";
import "./App.css";

export default function App() {

  // LOCAL STORAGE LOAD

  const [stocks, setStocks] = useState(() => {

    const savedStocks =
      localStorage.getItem("inventoryStocks");

    return savedStocks
      ? JSON.parse(savedStocks)
      : [];

  });

  // MODAL

  const [showModal, setShowModal] =
    useState(false);

  // EDIT MODE

  const [editId, setEditId] =
    useState(null);

  // SEARCH

  const [search, setSearch] =
    useState("");

  // FORM STATES

  const [itemName, setItemName] =
    useState("");

  const [quantity, setQuantity] =
    useState("");

  const [category, setCategory] =
    useState("");

  const [image, setImage] =
    useState("");

  // SAVE LOCAL STORAGE

  useEffect(() => {

    localStorage.setItem(
      "inventoryStocks",
      JSON.stringify(stocks)
    );

  }, [stocks]);

  // ADD / UPDATE STOCK

  const handleAddStock = (e) => {

    e.preventDefault();

    // VALIDATION

    if (
      !itemName.trim() ||
      !quantity.trim() ||
      !category.trim() ||
      !image.trim()
    ) {
      alert("Please fill all fields");
      return;
    }

    if (isNaN(quantity)) {
      alert("Quantity must be numeric");
      return;
    }

    // EDIT STOCK

    if (editId) {

      const updatedStocks =
        stocks.map((stock) =>

          stock.id === editId
            ? {
                ...stock,
                itemName,
                quantity,
                category,
                image,
              }
            : stock
        );

      setStocks(updatedStocks);

      setEditId(null);

    } else {

      // NEW STOCK

      const newStock = {
        id: Date.now(),
        itemName,
        quantity,
        category,
        image,
      };

      setStocks((prevStocks) => [
        ...prevStocks,
        newStock,
      ]);

    }

    // CLEAR INPUTS

    setItemName("");
    setQuantity("");
    setCategory("");
    setImage("");

    // CLOSE MODAL

    setShowModal(false);
  };

  // DELETE STOCK

  const deleteStock = (id) => {

    const updatedStocks =
      stocks.filter(
        (stock) => stock.id !== id
      );

    setStocks(updatedStocks);
  };

  // EDIT STOCK

  const editStock = (stock) => {

    setItemName(stock.itemName);

    setQuantity(stock.quantity);

    setCategory(stock.category);

    setImage(stock.image);

    setEditId(stock.id);

    setShowModal(true);
  };

  // SEARCH FILTER

  const filteredStocks =
    stocks.filter((stock) =>

      stock.itemName
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  // DASHBOARD STATS

  const totalProducts =
    stocks.length;

  const lowStock =
    stocks.filter(
      (stock) => stock.quantity < 10
    ).length;

  const totalQuantity =
    stocks.reduce(
      (total, stock) =>
        total + Number(stock.quantity),
      0
    );

  return (

    <div className="app">

      {/* HEADER */}

      <div className="top-section">

        <div>

          <h1>
            Inventory Stock Manager
          </h1>

          <p>
            Production Level Inventory Dashboard
          </p>

        </div>

        <button
          className="add-btn"
          onClick={() => {

            setShowModal(true);

            setEditId(null);

            setItemName("");
            setQuantity("");
            setCategory("");
            setImage("");
          }}
        >
          + Add Stock
        </button>

      </div>

      {/* DASHBOARD */}

      <div className="dashboard">

        <div className="dashboard-card">

          <h3>Total Products</h3>

          <h2>{totalProducts}</h2>

        </div>

        <div className="dashboard-card">

          <h3>Low Stock</h3>

          <h2>{lowStock}</h2>

        </div>

        <div className="dashboard-card">

          <h3>Total Quantity</h3>

          <h2>{totalQuantity}</h2>

        </div>

      </div>

      {/* SEARCH */}

      <div className="search-box">

        <input
          type="text"
          placeholder="Search inventory..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>

      {/* CARDS */}

      <div className="card-container">

        {filteredStocks.length === 0 ? (

          <div className="empty-state">

            <h2>
              No Inventory Found
            </h2>

          </div>

        ) : (

          filteredStocks.map((stock) => (

            <div
              className="inventory-card"
              key={stock.id}
            >

              <img
                src={stock.image}
                alt={stock.itemName}
              />

              <div className="card-content">

                <h2>
                  {stock.itemName}
                </h2>

                <p>
                  <span>Quantity</span>
                  {stock.quantity}
                </p>

                <p>
                  <span>Category</span>
                  {stock.category}
                </p>

                {/* LOW STOCK */}

                {stock.quantity < 10 && (

                  <div className="low-stock">

                    LOW STOCK

                  </div>

                )}

                <div className="action-buttons">

                  <button
                    className="edit-btn"
                    onClick={() =>
                      editStock(stock)
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteStock(stock.id)
                    }
                  >
                    Delete
                  </button>

                </div>

              </div>

            </div>

          ))

        )}

      </div>

      {/* MODAL */}

      {showModal && (

        <div className="modal-overlay">

          <div className="modal">

            <h2>

              {editId
                ? "Edit Stock"
                : "Add Inventory"}

            </h2>

            <form onSubmit={handleAddStock}>

              <input
                type="text"
                placeholder="Item Name"
                value={itemName}
                onChange={(e) =>
                  setItemName(
                    e.target.value
                  )
                }
              />

              <input
                type="text"
                placeholder="Quantity"
                value={quantity}
                onChange={(e) =>
                  setQuantity(
                    e.target.value
                  )
                }
              />

              <input
                type="text"
                placeholder="Category"
                value={category}
                onChange={(e) =>
                  setCategory(
                    e.target.value
                  )
                }
              />

              <input
                type="text"
                placeholder="Image URL"
                value={image}
                onChange={(e) =>
                  setImage(
                    e.target.value
                  )
                }
              />

              <div className="modal-buttons">

                <button type="submit">

                  {editId
                    ? "Update"
                    : "Add Stock"}

                </button>

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() =>
                    setShowModal(false)
                  }
                >
                  Cancel
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}