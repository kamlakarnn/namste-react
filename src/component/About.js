import React from "react";
import UserContext from "../utils/UserContext";

class About extends React.Component {
  constructor(props){
    super(props);
    console.log("constructor called");  
  }         
  render() {
    return (
      <div>
        <h2>this is about us compoent </h2>
         <UserContext.Consumer>
          {(data) => <div>welcome {data?.loggedInUser}</div>}
        </UserContext.Consumer>
      </div>
    );
  }
}

export default About;   
