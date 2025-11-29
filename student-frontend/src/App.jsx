// import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
// import StudentList from "./components/StudentList";
// import AddStudent from "./components/AddStudent";
// import EditStudent from "./components/EditStudent";

// export default function App() {
//   return (
//     <Router>
//       <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
//         <div className="container">
//           <Link className="navbar-brand fw-bold" to="/">
//             SMS
//           </Link>
//           <div className="collapse navbar-collapse">
//             <ul className="navbar-nav me-auto">
//               <li className="nav-item">
//                 <Link className="nav-link" to="/">
//                   Students
//                 </Link>
//               </li>
//               <li className="nav-item">
//                 <Link className="nav-link" to="/add">
//                   Add
//                 </Link>
//               </li>
//             </ul>
//           </div>
//         </div>
//       </nav>

//       <div className="container mt-4">
//         <Routes>
//           <Route path="/" element={<StudentList />} />
//           <Route path="/add" element={<AddStudent />} />
//           <Route path="/edit/:id" element={<EditStudent />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }
import { BrowserRouter, Routes, Route } from "react-router-dom";
import StudentTable from "./components/StudentTable";
import AddStudent from "./components/AddStudent";
import EditStudent from "./components/EditStudent";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudentTable />} />
        <Route path="/add" element={<AddStudent />} />
        <Route path="/edit/:id" element={<EditStudent />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
