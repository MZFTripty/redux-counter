// import {
//   decrement,
//   increment,
//   incrementByFive,
// } from "./redux/features/counterSlice";
// import { useAppDispatch, useAppSelector } from "./redux/hook";
// import type { RootState } from "./redux/store";

// function App() {
//   const count = useAppSelector((state: RootState) => state.counter.count);
//   const dispatch = useAppDispatch();

//   const isMultipleOfFive = count !== 0 && count % 5 === 0;

//   return (
//     <>
//       <h2 className="text-center mt-8 text-3xl font-bold">Redux Counter</h2>
//       <div className="flex items-center gap-4 h-screen justify-center w-full ">
//         <div className="border border-gray-300 p-8 rounded-lg flex items-center gap-4">
//           {/* <button onClick={() => dispatch(incrementByFive(5))} className="bg-green-500 text-white px-4 py-2 rounded">
//             INCREMENT BY 5
//           </button> */}
//           <button
//             onClick={() => dispatch(increment(1))}
//             className="bg-green-500 text-white px-4 py-2 rounded"
//           >
//             INCREMENT
//           </button>
//           <span className="text-2xl font-bold">{count}</span>
//           <button
//             onClick={() => dispatch(decrement(1))}
//             className="bg-red-500 text-white px-4 py-2 rounded"
//           >
//             DECREMENT
//           </button>
//         </div>
//         {/* Conditional Box */}
//         {isMultipleOfFive && (
//           <div className="w-20 h-20 bg-blue-500 rounded-lg shadow-lg animate-bounce"></div>
//         )}
//       </div>
//     </>
//   );
// }

// export default App;


import { decrement, increment } from "./redux/features/counterSlice";
import { useAppDispatch, useAppSelector } from "./redux/hook";
import type { RootState } from "./redux/store";

function App() {
  const { count, boxes } = useAppSelector((state: RootState) => state.counter);
  const dispatch = useAppDispatch();

  return (
    <>
      <h2 className="text-center text-2xl font-bold mt-10">Redux Counter</h2>
      <div className="flex flex-col items-center gap-6 h-screen justify-center w-full">
        <div className="border border-gray-300 p-8 rounded-lg flex items-center gap-4">
          <button
            onClick={() => dispatch(increment(1))}
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            INCREMENT
          </button>

          <span className="text-2xl font-bold">{count}</span>

          <button
            onClick={() => dispatch(decrement(1))}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            DECREMENT
          </button>
        </div>

        {/* Box container */}
        <div className="flex flex-wrap gap-3 justify-center mt-4">
          {boxes.map((color, index) => (
            <div
              key={index}
              className="w-16 h-16 rounded"
              style={{ backgroundColor: color }}
            ></div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
