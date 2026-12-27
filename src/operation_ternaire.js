import React from "react";

function Operation_ternaire() {

  const nom = "tata";
  const mdp = "";

  return (
    <div>
      <h3>operation_ternaire</h3>
      <p>{nom ? nom : "rien"}</p>
      <p>{mdp ? mdp : "rien"}</p>
    </div>
  );
}

export default Operation_ternaire;
