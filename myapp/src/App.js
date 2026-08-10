
// // // // import First from './First.js'
// // // // import Second from './Second.js'
// // // // import Parent from './Parent.js'
// // // // import Page from './Pages/Page.js';

// // // // function App() {
// // // //   return (
// // // //     <div>
// // // //       <Page/>
// // // //       <Parent/>
// // // //       <First/>
// // // //       <Second/>
// // // //     </div>
// // // //   );
// // // // }

// // // // export default App;
// // // // import Page from './Pages/Page.js';
// // // // // import Button from "./atoms/Button";
// // // // // import SearchBar from "./molecules/SearchBar.js";
// // // // // import Card from "./organisms/Card.js";
// // // // // import Page from "./pages/Page.js";
// // // // // import Blueprint from "./templates/Blueprint.js";

// // // // function App() {
// // // //   return (
// // // //     <Page/>
// // // //   );
// // // // }

// // // // export default App;



// // // const fruits=["Apple","Banana","Orange"];
// // // function App(){
// // //   return(
// // //     <div>
// // //       {fruits.map((fruit)=>(
// // //         <p key={fruit}>{fruit}</p>
// // //       ))}
// // //     </div>
// // //   );
// // // }
// // // export default App;

// // import Counter from "./Counter";
// // function App(){
// //   return(
// //     <Counter/>
// //   );

// // }
// // export default App;
// // import Homepage from "./Page/Homepage"

// // function App() {

// //   return <Homepage />;

// // }

// // export default App;

// import MyCounter from './Counter'
// import {Add} from './Math'
// import {Routes,Route} from 'react-router-dom'
// import First from './First'

// function App(){
//   return(
//     <>
//     <Navbar/>
//    <Routes>
//     <Route path='/counter' element={<MyCounter/>}/>
//     <Route path='/first' element={<First/>}/>
//     <Route path="*" element={<h1>Incorrect Route</h1>}/>
//    </Routes>
//     </>
//   );
// }
// export default App
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Books from "./pages/Books";
import Authors from "./pages/Authors";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

import AtomicHabits from "./pages/books/AtomicHabits";
import TheAlchemist from "./pages/books/TheAlchemist";
import RichDadPoorDad from "./pages/books/RichDadPoorDad";
import Ikigai from "./pages/books/Ikigai";
import DeepWork from "./pages/books/DeepWork";
import ThinkAndGrowRich from "./pages/books/ThinkAndGrowRich";

import JamesClear from "./pages/authors/JamesClear";
import PauloCoelho from "./pages/authors/PauloCoelho";
import RobertKiyosaki from "./pages/authors/RobertKiyosaki";
import HectorGarcia from "./pages/authors/HectorGarcia";
import CalNewport from "./pages/authors/CalNewport";
import NapoleonHill from "./pages/authors/NapoleonHill";

function App() {
  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/books" element={<Books />} />
      <Route path="/books/atomic-habits" element={<AtomicHabits />} />
      <Route path="/books/the-alchemist" element={<TheAlchemist />} />
      <Route path="/books/rich-dad-poor-dad" element={<RichDadPoorDad />} />
      <Route path="/books/ikigai" element={<Ikigai />} />
      <Route path="/books/deep-work" element={<DeepWork />} />
      <Route path="/books/think-and-grow-rich" element={<ThinkAndGrowRich />} />

      <Route path="/authors" element={<Authors />} />
      <Route path="/authors/james-clear" element={<JamesClear />} />
      <Route path="/authors/paulo-coelho" element={<PauloCoelho />} />
      <Route path="/authors/robert-kiyosaki" element={<RobertKiyosaki />} />
      <Route path="/authors/hector-garcia" element={<HectorGarcia />} />
      <Route path="/authors/cal-newport" element={<CalNewport />} />
      <Route path="/authors/napoleon-hill" element={<NapoleonHill />} />

      <Route path="/about" element={<About />} />

      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}

export default App;
