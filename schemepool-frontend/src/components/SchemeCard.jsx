import React from "react";

const SchemeCard = ({ scheme }) => {
  return (
    <div className="w-3xl m-4 bg-pink-300 rounded-2xl p-5">
      <h1 className="text-2xl font-bold">{scheme.name}</h1>
      <h3>{scheme.description}</h3>
      <h2 className="text-xl font-bold">Basic Eligibility Criteria</h2>
      <ul>
        <li>Minimum Age: {scheme.eligibility.ageMin}</li>
        <li>Maximum Age: {scheme.eligibility.ageMax}</li>
        <li>Max Income: {scheme.eligibility.incomeMax}</li>
        <li>
          Occupation:{" "}
          {scheme.eligibility.occupation.map((e, i) => (
            <span key={i} className="bg-green-300 font-serif rounded-full px-2 py-0.5">
              {e}
            </span>
          ))}
        </li>
      </ul>
      <h2 className="text-xl font-bold">Documents Required</h2>
      <ul className="list-disc ml-10">
        {scheme.documents.map((e, i) => (
          <li key={i}>{e}</li>
        ))}
      </ul>
      <div className="flex items-center justify-center">
        <a
          href={scheme.officialLink}
          className="p-3 my-6 bg-black font-bold text-white rounded-full"
        >
          Apply now
        </a>
      </div>
    </div>
  );
};

export default SchemeCard;
