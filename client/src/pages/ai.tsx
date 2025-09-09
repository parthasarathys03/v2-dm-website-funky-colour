<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DecisionMindAI Production Support</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest/dist/umd/lucide.js"></script>
    <style>
        .animate-spin {
            animation: spin 1s linear infinite;
        }
        .animate-pulse {
            animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        .animate-bounce {
            animation: bounce 1s infinite;
        }
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: .5; }
        }
        @keyframes bounce {
            0%, 100% {
                transform: translateY(-25%);
                animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
            }
            50% {
                transform: translateY(0);
                animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
            }
        }
    </style>
</head>
<body class="bg-white text-black">
    <!-- Header -->
    <header class="sticky top-0 bg-white shadow-sm z-50">
        <div class="container mx-auto px-6 py-4 flex justify-between items-center">
            <h1 class="text-2xl font-bold text-black">DecisionMindAI</h1>
            <nav class="flex gap-6">
                <a href="#logs" class="text-black hover:text-blue-600 transition-colors">Auto Identify</a>
                <a href="#workflow" class="text-black hover:text-blue-600 transition-colors">Workflow</a>
                <a href="#reports" class="text-black hover:text-blue-600 transition-colors">Reports</a>
                <button class="bg-black text-white py-2 px-6 rounded-full hover:bg-gray-800 transition-colors animate-pulse">
                    Schedule a Demo
                </button>
            </nav>
        </div>
    </header>

    <main class="p-8 space-y-12">
        <!-- Hero Section -->
        <section class="text-center py-12">
            <h1 class="text-5xl font-bold mb-6" style="color: #1e40af;">
                DecisionMindAI Production Support
            </h1>
            <p class="text-xl text-black max-w-4xl mx-auto leading-relaxed">
                Intelligent monitoring, automated incident response, and workflow orchestration
            </p>
        </section>

        <!-- Auto Identify Errors Section -->
        <section id="logs" class="bg-gray-50 p-8 rounded-2xl">
            <h2 class="text-3xl font-bold text-black mb-8 text-center">Auto Identify Errors in Logs/Tickets</h2>
            
            <div class="grid md:grid-cols-3 gap-8">
                <!-- Log Input -->
                <div class="bg-white p-6 rounded-lg shadow-lg">
                    <h3 class="text-xl font-bold text-black mb-4">Live System Logs</h3>
                    <textarea 
                        id="logInput"
                        class="w-full h-40 p-4 border border-gray-300 rounded-md text-black bg-gray-50 resize-none"
                        placeholder="Paste your logs here..."
                    ></textarea>
                    <button 
                        id="analyzeBtn"
                        onclick="analyzeLogs()"
                        class="w-full mt-4 bg-black hover:bg-gray-800 text-white px-4 py-2 rounded-md transition-colors flex items-center justify-center"
                    >
                        <i data-lucide="search" class="w-4 h-4 mr-2"></i>
                        <span id="analyzeText">Analyze</span>
                    </button>
                </div>

                <!-- AI Analysis Results -->
                <div class="bg-white p-6 rounded-lg shadow-lg">
                    <h3 class="text-xl font-bold text-black mb-4">AI Analysis Results</h3>
                    <div id="analysisResults" class="space-y-4">
                        <div class="bg-gray-50 p-4 rounded-md">
                            <h4 class="font-semibold text-black mb-2">Detected Issues:</h4>
                            <ul class="text-sm text-black space-y-1">
                                <li>• HTTP 500 Internal Server Error</li>
                                <li>• NullPointerException detected</li>
                                <li>• Database connection timeout</li>
                            </ul>
                        </div>
                        <div class="bg-gray-50 p-4 rounded-md">
                            <h4 class="font-semibold text-black mb-2">Root Causes:</h4>
                            <ul class="text-sm text-black space-y-1">
                                <li>• Database pool exhausted</li>
                                <li>• Memory leak in application</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <!-- Error Severity Distribution -->
                <div class="bg-white p-6 rounded-lg shadow-lg">
                    <h3 class="text-xl font-bold text-black mb-4">Error Severity Distribution</h3>
                    <div class="space-y-4">
                        <div class="space-y-3">
                            <div class="flex justify-between items-center">
                                <span class="text-black font-medium">Critical</span>
                                <span class="text-red-600 font-bold">12</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-2">
                                <div class="bg-red-600 h-2 rounded-full" style="width: 25%;"></div>
                            </div>

                            <div class="flex justify-between items-center">
                                <span class="text-black font-medium">High</span>
                                <span class="text-orange-600 font-bold">28</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-2">
                                <div class="bg-orange-600 h-2 rounded-full" style="width: 58%;"></div>
                            </div>

                            <div class="flex justify-between items-center">
                                <span class="text-black font-medium">Medium</span>
                                <span class="text-yellow-600 font-bold">45</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-2">
                                <div class="bg-yellow-600 h-2 rounded-full" style="width: 92%;"></div>
                            </div>

                            <div class="flex justify-between items-center">
                                <span class="text-black font-medium">Low</span>
                                <span class="text-green-600 font-bold">15</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-2">
                                <div class="bg-green-600 h-2 rounded-full" style="width: 33%;"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Workflow Orchestration Section -->
        <section id="workflow" class="bg-gray-50 p-8 rounded-2xl">
            <h2 class="text-3xl font-bold text-black mb-8 text-center">Workflow Orchestration</h2>
            
            <!-- Pipeline Stages -->
            <div class="flex justify-between items-center mb-8" id="pipelineStages">
                <div class="flex flex-col items-center">
                    <div class="w-16 h-16 rounded-full flex items-center justify-center mb-2 bg-gray-300 transition-all duration-500" id="stage-0">
                        <span class="text-white font-bold">1</span>
                    </div>
                    <span class="font-medium text-black">Source</span>
                </div>
                <div class="flex flex-col items-center">
                    <div class="w-16 h-16 rounded-full flex items-center justify-center mb-2 bg-gray-300 transition-all duration-500" id="stage-1">
                        <span class="text-white font-bold">2</span>
                    </div>
                    <span class="font-medium text-black">Build</span>
                </div>
                <div class="flex flex-col items-center">
                    <div class="w-16 h-16 rounded-full flex items-center justify-center mb-2 bg-gray-300 transition-all duration-500" id="stage-2">
                        <span class="text-white font-bold">3</span>
                    </div>
                    <span class="font-medium text-black">Deploy</span>
                </div>
                <div class="flex flex-col items-center">
                    <div class="w-16 h-16 rounded-full flex items-center justify-center mb-2 bg-gray-300 transition-all duration-500" id="stage-3">
                        <span class="text-white font-bold">4</span>
                    </div>
                    <span class="font-medium text-black">Verify</span>
                </div>
            </div>

            <!-- Progress Bar -->
            <div class="w-full bg-gray-300 rounded-full h-2 mb-8">
                <div id="progressBar" class="h-2 rounded-full bg-blue-500 transition-all duration-500" style="width: 0%;"></div>
            </div>

            <!-- Controls -->
            <div class="flex gap-4 justify-center mb-8">
                <button 
                    onclick="runPipeline()"
                    class="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md transition-colors flex items-center"
                >
                    <i data-lucide="play" class="w-4 h-4 mr-2"></i>
                    Run Pipeline
                </button>
                <button 
                    onclick="simulateFailure()"
                    class="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-md transition-colors flex items-center"
                >
                    <i data-lucide="alert-triangle" class="w-4 h-4 mr-2"></i>
                    Simulate Failure
                </button>
            </div>
        </section>

        <!-- Reports Dashboard -->
        <section id="reports" class="bg-gray-50 p-8 rounded-2xl">
            <h2 class="text-3xl font-bold text-black mb-8 text-center">Reports Dashboard</h2>
            
            <!-- KPI Cards -->
            <div class="grid md:grid-cols-4 gap-6 mb-8">
                <div class="bg-white p-6 rounded-lg shadow-lg">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-black text-sm">Incidents</p>
                            <p class="text-3xl font-bold text-black">2847</p>
                            <p class="text-green-600 text-sm">+12%</p>
                        </div>
                        <i data-lucide="activity" class="w-8 h-8 text-blue-500"></i>
                    </div>
                </div>
                
                <div class="bg-white p-6 rounded-lg shadow-lg">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-black text-sm">MTTR</p>
                            <p class="text-3xl font-bold text-black">142ms</p>
                            <p class="text-green-600 text-sm">-23%</p>
                        </div>
                        <i data-lucide="clock" class="w-8 h-8 text-orange-500"></i>
                    </div>
                </div>
                
                <div class="bg-white p-6 rounded-lg shadow-lg">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-black text-sm">Uptime</p>
                            <p class="text-3xl font-bold text-black">99%</p>
                            <p class="text-green-600 text-sm">+5%</p>
                        </div>
                        <i data-lucide="trending-up" class="w-8 h-8 text-green-500"></i>
                    </div>
                </div>
                
                <div class="bg-white p-6 rounded-lg shadow-lg">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-black text-sm">Alerts</p>
                            <p class="text-3xl font-bold text-black">23</p>
                            <p class="text-red-600 text-sm">-18%</p>
                        </div>
                        <i data-lucide="alert-triangle" class="w-8 h-8 text-red-500"></i>
                    </div>
                </div>
            </div>

            <!-- Chart Placeholders -->
            <div class="grid lg:grid-cols-2 gap-8">
                <div class="bg-white p-6 rounded-lg shadow-lg">
                    <h3 class="text-xl font-bold text-black mb-4">Workflow Performance</h3>
                    <div class="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                        <div class="text-center">
                            <i data-lucide="bar-chart-3" class="w-16 h-16 mx-auto mb-4 text-gray-400"></i>
                            <p class="text-black">Incidents by Severity Chart</p>
                        </div>
                    </div>
                </div>
                
                <div class="bg-white p-6 rounded-lg shadow-lg">
                    <h3 class="text-xl font-bold text-black mb-4">Error Trends</h3>
                    <div class="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                        <div class="text-center">
                            <i data-lucide="trending-up" class="w-16 h-16 mx-auto mb-4 text-gray-400"></i>
                            <p class="text-black">Error Rate Trend Chart</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA Section -->
        <section class="text-center py-12">
            <h2 class="text-4xl font-bold text-black mb-6">
                Ready to Transform Your Operations?
            </h2>
            <p class="text-xl text-black mb-8 max-w-2xl mx-auto">
                Experience the power of AI-driven production support
            </p>
            <button class="bg-black hover:bg-gray-800 text-white px-8 py-4 text-lg rounded-md transition-colors animate-pulse">
                Schedule a Demo
            </button>
        </section>
    </main>
    
    <footer class="mt-10 p-4 text-center bg-gray-50">
        <p class="text-black">&copy; 2024 DecisionMindAI. All rights reserved.</p>
    </footer>

    <script>
        // Initialize Lucide icons
        lucide.createIcons();

        let isAnalyzing = false;
        let pipelineRunning = false;
        let pipelineStage = 0;
        let failureSimulated = false;

        function analyzeLogs() {
            const logInput = document.getElementById('logInput');
            const analyzeBtn = document.getElementById('analyzeBtn');
            const analyzeText = document.getElementById('analyzeText');
            
            if (isAnalyzing || !logInput.value.trim()) return;
            
            isAnalyzing = true;
            analyzeText.textContent = 'Analyzing...';
            analyzeBtn.disabled = true;
            
            setTimeout(() => {
                isAnalyzing = false;
                analyzeText.textContent = 'Analyze';
                analyzeBtn.disabled = false;
                // Analysis complete logic here
            }, 2000);
        }

        function runPipeline() {
            if (pipelineRunning) return;
            
            pipelineRunning = true;
            pipelineStage = 0;
            failureSimulated = false;
            
            const progressBar = document.getElementById('progressBar');
            progressBar.style.width = '0%';
            progressBar.className = 'h-2 rounded-full bg-blue-500 transition-all duration-500';
            
            // Reset all stages
            for (let i = 0; i <= 3; i++) {
                const stage = document.getElementById(`stage-${i}`);
                stage.className = 'w-16 h-16 rounded-full flex items-center justify-center mb-2 bg-gray-300 transition-all duration-500';
                stage.innerHTML = `<span class="text-white font-bold">${i + 1}</span>`;
            }
            
            const interval = setInterval(() => {
                const currentStage = document.getElementById(`stage-${pipelineStage}`);
                currentStage.className = 'w-16 h-16 rounded-full flex items-center justify-center mb-2 bg-blue-500 animate-pulse transition-all duration-500';
                currentStage.innerHTML = '<i data-lucide="clock" class="w-8 h-8 text-white animate-spin"></i>';
                lucide.createIcons();
                
                setTimeout(() => {
                    currentStage.className = 'w-16 h-16 rounded-full flex items-center justify-center mb-2 bg-green-500 transition-all duration-500';
                    currentStage.innerHTML = '<i data-lucide="check-circle" class="w-8 h-8 text-white"></i>';
                    lucide.createIcons();
                    
                    pipelineStage++;
                    progressBar.style.width = `${(pipelineStage / 4) * 100}%`;
                    
                    if (pipelineStage >= 4) {
                        pipelineRunning = false;
                        clearInterval(interval);
                    }
                }, 1000);
            }, 1500);
        }

        function simulateFailure() {
            failureSimulated = true;
            pipelineStage = 2;
            pipelineRunning = false;
            
            const progressBar = document.getElementById('progressBar');
            progressBar.style.width = '50%';
            progressBar.className = 'h-2 rounded-full bg-red-500 transition-all duration-500';
            
            // Set first two stages as completed
            for (let i = 0; i < 2; i++) {
                const stage = document.getElementById(`stage-${i}`);
                stage.className = 'w-16 h-16 rounded-full flex items-center justify-center mb-2 bg-green-500 transition-all duration-500';
                stage.innerHTML = '<i data-lucide="check-circle" class="w-8 h-8 text-white"></i>';
            }
            
            // Set failed stage
            const failedStage = document.getElementById('stage-2');
            failedStage.className = 'w-16 h-16 rounded-full flex items-center justify-center mb-2 bg-red-500 animate-bounce transition-all duration-500';
            failedStage.innerHTML = '<i data-lucide="alert-triangle" class="w-8 h-8 text-white"></i>';
            
            lucide.createIcons();
        }

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    </script>
</body>
</html>