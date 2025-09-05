// const heading =React.createElement("h1",{},"hello world with react");
//         const rootElement= ReactDOM.createRoot(document.getElementById("root"));
//         rootElement.render(heading);

const parent =React.createElement("div",{},[
  React.createElement("div",{id:"child1"},[
        React.createElement("h1",{},"Hi I Am 1a H1"),
           React.createElement("h1",{},"Hi I Am 1b H1"),
  ])      ,
    React.createElement("div",{id:"child2"},[
        React.createElement("h1",{},"Hi I Am 2a H1"),
           React.createElement("h1",{},"Hi I Am 2b H1"),
  ])      
]);
const roots=ReactDOM.createRoot(document.getElementById("root"));


roots.render(parent);














