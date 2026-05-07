import { useEffect, useState } from "react"
import {
  useNavigate,
  useParams,
} from "react-router-dom"
import axios from "axios"

function DetailPage({ saved, dispatch }) {
  const { barcode } = useParams()
  const navigate = useNavigate()

  const [product, setProduct] =
    useState(null)

  const [loading, setLoading] =
    useState(true)

  const [error, setError] =
    useState(null)

  useEffect(() => {
    let cancelled = false

    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`
        )

        if (!cancelled) {
          setProduct(response.data.product)
          setLoading(false)
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            "Could not load product."
          )
          setLoading(false)
        }
      }
    }

    fetchProduct()

    return () => {
      cancelled = true
    }
  }, [barcode])

  const isSaved = saved.some(
    (p) => p.code === barcode
  )

  const handleSaveToggle = () => {
    if (isSaved) {
      dispatch({
        type: "REMOVE",
        code: barcode,
      })
    } else {
      dispatch({
        type: "ADD",
        product: product,
      })
    }
  }

  if (loading)
    return <p>Loading product...</p>

  if (error) return <p>{error}</p>

  if (!product)
    return <p>Product not found.</p>

  return (
    <div className="detail-page">
      <button
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <h1>{product.product_name}</h1>

      <img
        src={
          product.image_small_url ||
          "https://via.placeholder.com/150"
        }
        alt={product.product_name}
      />

      <p>
        Brand: {product.brands}
      </p>

      <h2>Nutrition Per 100g</h2>

      <p>
        Calories:{" "}
        {
          product.nutriments?.[
            "energy-kcal_100g"
          ]
        }
      </p>

      <p>
        Protein:{" "}
        {
          product.nutriments
            ?.proteins_100g
        }{" "}
        g
      </p>

      <p>
        Carbs:{" "}
        {
          product.nutriments
            ?.carbohydrates_100g
        }{" "}
        g
      </p>

      <p>
        Fat:{" "}
        {
          product.nutriments?.fat_100g
        }{" "}
        g
      </p>

      <button onClick={handleSaveToggle}>
        {isSaved
          ? "★ Remove from Saved"
          : "☆ Save to My List"}
      </button>
    </div>
  )
}

export default DetailPage