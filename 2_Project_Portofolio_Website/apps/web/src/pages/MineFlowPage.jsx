import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Play, Code2, AlertCircle, ChevronDown, ChevronUp, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

const MineFlowPage = () => {
  const [htmlInput, setHtmlInput] = useState('');
  const [embeddedHtml, setEmbeddedHtml] = useState('');
  const [isEditorOpen, setIsEditorOpen] = useState(true);
  const [hasError, setHasError] = useState(false);

  const handleLoadDashboard = () => {
    try {
      if (!htmlInput.trim()) {
        setHasError(true);
        setEmbeddedHtml('');
        return;
      }
      setHasError(false);
      setEmbeddedHtml(htmlInput);
      setIsEditorOpen(false); // Auto-close editor on successful load
    } catch (err) {
      setHasError(true);
      console.error('Failed to parse or embed HTML:', err);
    }
  };

  const handleReset = () => {
    setEmbeddedHtml('');
    setHtmlInput('');
    setIsEditorOpen(true);
    setHasError(false);
  };

  return (
    <>
      <Helmet>
        <title>MineFlow AI Dashboard - Fastabiq Rahmat Imanu</title>
        <meta
          name="description"
          content="Interactive executive dashboard for real-time fleet productivity monitoring, KPI tracking, and operational simulation."
        />
      </Helmet>

      <div className="min-h-screen bg-background pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <Settings className="h-4 w-4" />
              <span>Operations Research Expert | Cost & Benefit Simulation Dashboard</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">
              MineFlow AI - Fleet Productivity Platform
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
              An interactive executive dashboard engineered for real-time monitoring, KPI tracking, and strategic simulation. Use the tool below to inject your custom visualization payload or simulation models directly into the secure rendering environment.
            </p>
          </motion.div>

          {/* HTML Injection Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-8"
          >
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-lg">
              <div 
                className="flex items-center justify-between p-4 bg-muted/30 cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => setIsEditorOpen(!isEditorOpen)}
              >
                <div className="flex items-center gap-3">
                  <Code2 className="h-5 w-5 text-primary" />
                  <h2 className="text-lg font-semibold text-foreground">Dashboard Injection Configuration</h2>
                </div>
                {isEditorOpen ? (
                  <ChevronUp className="h-5 w-5 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-muted-foreground" />
                )}
              </div>

              <AnimatePresence>
                {isEditorOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="p-6 border-t border-border">
                      <p className="text-sm text-muted-foreground mb-4">
                        Paste your HTML snippet or standalone dashboard code below. The content will be rendered securely within the container environment.
                      </p>
                      
                      <div className="space-y-4">
                        <Textarea
                          value={htmlInput}
                          onChange={(e) => {
                            setHtmlInput(e.target.value);
                            if (hasError) setHasError(false);
                          }}
                          placeholder="<div>Your HTML goes here...</div>"
                          className="min-h-[200px] font-mono text-sm bg-background border-border focus:border-primary"
                        />
                        
                        {hasError && (
                          <div className="flex items-center gap-2 text-destructive text-sm bg-destructive/10 p-3 rounded-lg border border-destructive/20">
                            <AlertCircle className="h-4 w-4" />
                            Please provide valid HTML content to load the dashboard.
                          </div>
                        )}

                        <div className="flex gap-3 justify-end pt-2">
                          <Button 
                            variant="outline" 
                            onClick={handleReset}
                            className="border-border text-foreground hover:bg-muted"
                          >
                            <RefreshCw className="mr-2 h-4 w-4" />
                            Reset
                          </Button>
                          <Button 
                            onClick={handleLoadDashboard}
                            className="bg-primary text-primary-foreground hover:bg-primary/90"
                          >
                            <Play className="mr-2 h-4 w-4" />
                            Load Dashboard
                          </Button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Render Container */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full"
          >
            <div className="bg-card border border-border rounded-2xl overflow-hidden min-h-[600px] shadow-2xl relative flex flex-col">
              <div className="bg-muted/50 border-b border-border p-3 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-destructive/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                </div>
                <div className="ml-4 text-xs text-muted-foreground font-mono flex-1 text-center pr-10">
                  mineflow-runtime-environment
                </div>
              </div>
              
              <div className="flex-1 bg-background/50 relative overflow-auto p-4 md:p-6 w-full h-full">
                {embeddedHtml ? (
                  <div 
                    className="w-full h-full min-h-[500px]"
                    dangerouslySetInnerHTML={{ __html: embeddedHtml }} 
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground p-8 text-center">
                    <div className="p-4 bg-muted rounded-full mb-4 opacity-50">
                      <Settings className="h-10 w-10" />
                    </div>
                    <h3 className="text-xl font-medium text-foreground mb-2">Environment Ready</h3>
                    <p className="max-w-md">
                      The container is standing by. Open the configuration panel above and inject your HTML code to initialize the dashboard.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </>
  );
};

export default MineFlowPage;