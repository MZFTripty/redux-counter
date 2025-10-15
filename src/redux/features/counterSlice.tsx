// import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
// type counterType = {
//     count: number
// }
// const initialState: counterType = {
//     count: 0
// };

// const counterSlice = createSlice({
//     name: "counter",
//     initialState,
//     reducers: {
//         increment: (state, action: PayloadAction<number>) => {
//             state.count += action.payload;
//         },
//         decrement: (state, action: PayloadAction<number>) => {
//             state.count -= action.payload;
//         },
//         // incrementByFive : (state, action: PayloadAction<number>) =>{
//         //     state.count += action.payload;
//         // }
//     }
// });

// export const { increment, decrement, incrementByFive } = counterSlice.actions;
// export default counterSlice.reducer;






// increment by 1 then add a color box when counter value is multiply of 5
// decrement by 1 then remove a color box when counter value is multiple of 5 

// import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

// type counterType = {
//   count: number;
//   boxes: string[]; // store color strings
// };

// const initialState: counterType = {
//   count: 0,
//   boxes: [],
// };

// // Utility function to generate random color
// const getRandomColor = (): string => {
//   const letters = "0123456789ABCDEF";
//   let color = "#";
//   for (let i = 0; i < 6; i++) {
//     color += letters[Math.floor(Math.random() * 16)];
//   }
//   return color;
// };

// const counterSlice = createSlice({
//   name: "counter",
//   initialState,
//   reducers: {
//     increment: (state, action: PayloadAction<number>) => {
//       state.count += action.payload;

//       // if count becomes multiple of 5, push a new color box
//       if (state.count % 5 === 0 && state.count !== 0) {
//         state.boxes.push(getRandomColor());
//       }
//     },
//     decrement: (state, action: PayloadAction<number>) => {
//       const prevCount = state.count;
//       state.count -= action.payload;

//       // When moving downward and new value hits a multiple of 5
//       if (
//         state.count % 5 === 0 &&
//         state.count < prevCount &&
//         state.boxes.length > 0
//       ) {
//         state.boxes.pop();
//       }
//     },
//   },
// });

// export const { increment, decrement } = counterSlice.actions;
// export default counterSlice.reducer;







// increment by 1 then add a color box when counter value crosses a multiple of 5
// decrement by 1 then remove a color box when counter value drops below a multiple of 5

import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type counterType = {
  count: number;
  boxes: string[];
};

const initialState: counterType = {
  count: 0,
  boxes: [],
};

const getRandomColor = (): string => {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
};

const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment: (state, action: PayloadAction<number>) => {
      const prevCount = state.count;
      state.count += action.payload;

      // if count crosses a new multiple of 5 (like 5,10,15,…)
      if (Math.floor(state.count / 5) > Math.floor(prevCount / 5)) {
        state.boxes.push(getRandomColor());
      }
    },

    decrement: (state, action: PayloadAction<number>) => {
      const prevCount = state.count;
      state.count -= action.payload;

      // if count drops below a multiple of 5 (like 15→14, 10→9, etc)
      if (Math.floor(state.count / 5) < Math.floor(prevCount / 5)) {
        state.boxes.pop(); // remove last box
      }

      // prevent negative count
      if (state.count < 0) state.count = 0;
    },
  },
});

export const { increment, decrement } = counterSlice.actions;
export default counterSlice.reducer;

