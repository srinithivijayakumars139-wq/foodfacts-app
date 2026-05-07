import SearchBar from "../components/SearchBar"
import FoodList from "../components/FoodList"
import ErrorMessage from "../components/ErrorMessage"
import useFoodSearch from "../hooks/useFoodSearch"

function HomePage() {
  const { results, loading, error, searchFood } = useFoodSearch()

  return (
    <div className="page">
      <h1>Search Nutrition Info</h1>

      <SearchBar onSearch={searchFood} />

      {!loading && results.length === 0 && !error && (
        <p>Search for a food to see nutrition info.</p>
      )}

      {loading && <p>Loading...</p>}

      {error && <ErrorMessage message={error} />}

      <FoodList products={results} />
    </div>
  )
}

export default HomePage