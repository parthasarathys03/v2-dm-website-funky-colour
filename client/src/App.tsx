import { BrowserRouter, Routes, Route } from "react-router-dom";
import NudgeLandingPage from "@/pages/nudge-landing";
import Success4Page from "@/pages/success4";
import FinstraPage from "@/pages/finstra";
import AIProPage from "@/pages/ai-pro";
import AgenticAIPage from "@/pages/agentic-ai";
import ModelTuningPage from "@/pages/model-tuning";
import AskIQPage from "@/pages/askiq";
import ETLMigrationPage from "@/pages/etl-migration";
import DataOpsPage from "@/pages/dataops";
import NotFound from "@/pages/not-found";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<NudgeLandingPage />} />
        <Route path="/success4" element={<Success4Page />} />
        <Route path="/finstra" element={<FinstraPage />} />
        <Route path="/ai-pro" element={<AIProPage />} />
        <Route path="/agentic-ai" element={<AgenticAIPage />} />
        <Route path="/model-tuning" element={<ModelTuningPage />} />
        <Route path="/askiq" element={<AskIQPage />} />
        <Route path="/etl-migration" element={<ETLMigrationPage />} />
        <Route path="/dataops" element={<DataOpsPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
