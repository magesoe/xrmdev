import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Plugins from './pages/Plugins';
import CustomApis from './pages/CustomApis';
import FormScripts from './pages/FormScripts';
import PCF from './pages/PCF';
import DataModel from './pages/DataModel';
import AzureIntegration from './pages/AzureIntegration';
import Telemetry from './pages/Telemetry';
import EnvironmentManagement from './pages/EnvironmentManagement';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Helmet>
        <title>Modern Dataverse Development - Code Agent Friendly</title>
        <meta name="description" content="The modern way to build on Dataverse with code agent friendly patterns, shift-left error detection, comprehensive telemetry, and modern .NET and TypeScript development." />
        <meta name="keywords" content="Dataverse, Microsoft Dynamics 365, Power Platform, Modern Development, TypeScript, .NET, Azure Integration, Code Agent, AI-Friendly Development" />
        <link rel="canonical" href="https://www.xrm.dev" />
      </Helmet>

      <div className="min-h-screen bg-slate-950 text-white">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/plugins" element={<Plugins />} />
            <Route path="/custom-apis" element={<CustomApis />} />
            <Route path="/form-scripts" element={<FormScripts />} />
            <Route path="/pcf" element={<PCF />} />
            <Route path="/data-model" element={<DataModel />} />
            <Route path="/azure-integration" element={<AzureIntegration />} />
            <Route path="/telemetry" element={<Telemetry />} />
            <Route path="/environment-management" element={<EnvironmentManagement />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
