export const favouriteReducer = (state, action) => {
  switch (action.type) {
    case "TOGGLE_FAV":
      const exists = state.includes(action.payload);

      let updated;

      if (exists) {
        updated = state.filter(id => id !== action.payload);
      } else {
        updated = [...state, action.payload];
      }

      localStorage.setItem("favourites", JSON.stringify(updated));
      return updated;

    default:
      return state;
  }
};
