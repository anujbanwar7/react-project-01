import React from "react";

const Card = (props) => {
  return (
    <div>
    
        <div className="card">
          <div className="top">
            <img
              src={props.brandLogo}
              alt=""
            ></img>
            <button className="topbtn">save</button>
          </div>
          <div className="center">
            <h2>
              {props.companyName} <span> {props.datePosted}</span>
            </h2>
            <h1>{props.post}</h1>
            <div>
              <h4>{props.tag1}</h4>
              <h4>{props.tag2}</h4>
            </div>
          </div>
          <hr></hr>
          <div className="bottom">
            <div>
              <h3>${props.pay}/hr</h3>
              <h5>{props.location}</h5>
            </div>
            <button className="bottom btn">Apply now</button>
          </div>
        </div>
      
    </div>
  );
};

export default Card;
