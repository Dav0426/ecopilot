import { HashRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Overview from "./pages/Overview";
import NewEvaluation from "./pages/NewEvaluation";
import EvalResult from "./pages/EvalResult";
import Comparateur from "./pages/Comparateur";
import Evaluations from "./pages/Evaluations";
import Demos from "./pages/Demos";
import Insights from "./pages/Insights";
import ResponsibleAI from "./pages/ResponsibleAI";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Overview />} />
          <Route path="nouvelle" element={<NewEvaluation />} />
          <Route path="comparateur" element={<Comparateur />} />
          <Route path="evaluations" element={<Evaluations />} />
          <Route path="demos" element={<Demos />} />
          <Route path="insights" element={<Insights />} />
          <Route path="evaluation/:id" element={<EvalResult />} />
          <Route path="ia-responsable" element={<ResponsibleAI />} />
          <Route path="parametres" element={<Settings />} />
          <Route path="*" element={<Overview />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
