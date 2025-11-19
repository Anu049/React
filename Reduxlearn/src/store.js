import { createStore } from "redux";

//initial state
const initialState = {
    user: {
    username : "Anusha",
    balence : 250000,
},
};

//Action
export const addMoney = (amt) => ( {
    type: "addMoney",
    payload: amt,
});

export const removeMoney = (amt) => ( {
    type: "removeMoney",
    payload: amt,
});
 
//Reducer state
function reducer(state = initialState, action) {
    switch(action.type) {
        case "addMoney":
            return {
                user : {
                  username : state.user.username,
                  balence: state.user.balence + action.payload,
                },
            };

         case "removeMoney":
      return {
        user: {
          username: state.user.username,
          balence: state.user.balence - action.payload, 
        },
      };
  
            default:
                return state;
    }
}


const store = createStore(reducer);
export default store;