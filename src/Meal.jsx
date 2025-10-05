import React, { useEffect, useState } from "react";
import "./meal.css";

const Meal = () => {
  const [mealData, setMealData] = useState([]);
  const [area, setArea] = useState("Indian");
  const [inputData, setInputData] = useState("");


  useEffect(() => {
    const fetchDataFromAPI = async () => {
      const api = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
      );
      const data = await api.json();
      setMealData(data.meals || []);
    };
    fetchDataFromAPI();
  }, [area]);


  const submitHandler = async (e) => {
    e.preventDefault();
    const api = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${inputData}`
    );
    const data = await api.json();
    setMealData(data.meals || []);
    setInputData("");
  };

  return (
    <>
      <div className="text-center my-4">
        <h2 className="mb-3 text-primary fw-bold">
          🍽️ Explore Delicious Meals
        </h2>

    
        <div className="mb-4">
          {["Indian", "Canadian", "American", "Thai", "British", "Russian"].map(
            (country) => (
              <button
                key={country}
                onClick={() => setArea(country)}
                type="button"
                className={`btn mx-2 ${
                  area === country ? "btn-primary" : "btn-outline-primary"
                }`}
              >
                {country}
              </button>
            )
          )}
        </div>

       
        <form
          onSubmit={submitHandler}
          className="d-flex justify-content-center align-items-center gap-2 my-5"
        >
          <input
            onChange={(e) => setInputData(e.target.value)}
            value={inputData}
            type="text"
            placeholder="🔍 Search meal name..."
            className="form-control w-25 shadow-sm border-primary"
            style={{
              borderRadius: "8px",
              padding: "8px 12px",
            }}
          />
          <button
            type="submit"
            className="btn btn-primary px-4 py-2"
            style={{ borderRadius: "8px" }}
          >
            Search
          </button>
        </form>
      </div>

   
      <div
        className="d-flex flex-wrap justify-content-center align-items-center"
        style={{ gap: "20px" }}
      >
        {mealData && mealData.length > 0 ? (
          mealData.map((data) => (
            <div key={data.idMeal} className="text-center">
              <img
                src={data.strMealThumb}
                alt={data.strMeal}
                style={{
                  width: "220px",
                  borderRadius: "10px",
                  border: "2px solid blue",
                }}
              />
              <h5 className="mt-2">{data.strMeal}</h5>
            </div>
          ))
        ) : (
          <p className="text-muted mt-4">No meals found 🍛</p>
        )}
      </div>

      <div className="text-center my-5">
        <img
          src="PHTO.jpeg" 
          alt="Gaurav  Singh Sengar"
          className="rounded-circle border border-primary shadow-sm"
          style={{ width: "100px", height: "100px", objectFit: "cover" }}
        />
        <h5 className="mt-3 mb-0 fw-bold text-primary">Created by Gaurav Singh Sengar</h5>
        <p className="text-muted">Frontend Developer | React Enthusiast</p>
      </div>
    </>
  );
};

export default Meal;
