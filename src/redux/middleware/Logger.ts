// eslint-disable-next-line
const Logger = (state: any) => (next: any) => (action: any) => {
    console.log("Prev State:", state.getState());
    console.log("Action:", action);
    next(action);
    console.log("Next State:", state.getState());
};
export default Logger;