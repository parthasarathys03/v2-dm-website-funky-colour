import { BrowserRouter, Routes, Route } from "react-router-dom";
import NudgeLandingPage from "@/pages/nudge-landing";
import Success4Page from "@/pages/success4";
import FinstraPage from "@/pages/finstra";
import AIProductionPage from "@/pages/ai-production";
import AgenticAIPage from "@/pages/agentic-ai";
import ModelTuningPage from "@/pages/model-tuning";
import AskIQPage from "@/pages/askiq";
import ETLMigrationPage from "@/pages/etl-migration";
import NotFound from "@/pages/not-found";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<NudgeLandingPage />} />
        <Route path="/success4" element={<Success4Page />} />
        <Route path="/finstra" element={<FinstraPage />} />
        <Route path="/ai-production" element={<AIProductionPage />} />
        <Route path="/agentic-ai" element={<AgenticAIPage />} />
        <Route path="/model-tuning" element={<ModelTuningPage />} />
        <Route path="/askiq" element={<AskIQPage />} />
        <Route path="/etl-migration" element={<ETLMigrationPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
