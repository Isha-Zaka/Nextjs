import React from "react";

const getPredictedGender = async (name: string) => {
  const data = await fetch(`https://api.genderize.io/?name=${name}`);
  const result = await data.json();
  return result;
};

const getPredictedNationality = async (name: string) => {
  const data = await fetch(`https://api.nationalize.io/?name=${name}`);
  const result = await data.json();
  console.log(result)
  return result;
};

async function Prediction({ params }: any)  {
  const genderData = getPredictedGender(params.name);
  const countryData = getPredictedNationality(params.name);

  const [gender, nationality] = await Promise.all([genderData, countryData]);


  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl m-3 p-4">
      <div className="p-8">
        <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">
          Personal Info 
        </div>
        <div className=" block mt-1 text-lg leading-tight font-medium text-black">
          Name : {(gender.name).toUpperCase()}
        </div>
        <div className="block mt-1 text-lg leading-tight font-medium text-black">
          Gender: {((gender.gender).slice(0,1).toUpperCase())}{(gender.gender).slice(1)}
        </div>
        <div className="block mt-1 text-lg leading-tight font-medium text-black">
          Nationality: {nationality.country[0].country_id}
        </div>
      </div>
    </div>
  );
};

export default Prediction;
