import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Car, 
  FileSpreadsheet, 
  Clipboard, 
  Plus, 
  Trash2, 
  ExternalLink, 
  Copy, 
  Layout, 
  Search,
  Check,
  StickyNote,
  Terminal,
  Bot,
  MessageSquare,
  Sparkles,
  Calendar,
  Calculator,
  Mail,
  MessageCircle
} from 'lucide-react';

// --- Components ---

// 1. Sidebar Component (Navigation)
const Sidebar = ({ activeTab, setActiveTab }) => (
  <div className="w-20 bg-slate-900 flex flex-col items-center py-6 gap-6 fixed h-full z-10 hidden md:flex shadow-xl">
    <div className="p-3 bg-indigo-600 rounded-xl mb-4 shadow-lg shadow-indigo-900/50">
      <Layout className="w-6 h-6 text-white" />
    </div>
    
    <NavIcon 
      icon={<FileSpreadsheet />} 
      label="Hub" 
      active={activeTab === 'hub'} 
      onClick={() => setActiveTab('hub')} 
    />
    <NavIcon 
      icon={<Clipboard />} 
      label="Snippets" 
      active={activeTab === 'snippets'} 
      onClick={() => setActiveTab('snippets')} 
    />
    <NavIcon 
      icon={<StickyNote />} 
      label="Notes" 
      active={activeTab === 'notes'} 
      onClick={() => setActiveTab('notes')} 
    />
  </div>
);

const NavIcon = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`p-3 rounded-xl transition-all duration-200 group relative flex items-center justify-center ${
      active ? 'bg-slate-700 text-indigo-400 shadow-inner' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
    }`}
  >
    {React.cloneElement(icon, { size: 24 })}
    <span className="absolute left-16 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-slate-700 shadow-xl z-50">
      {label}
    </span>
  </button>
);

// 2. Launcher Card Component
const LauncherCard = ({ title, icon, url, colorClass, desc, compact = false }) => (
  <a 
    href={url} 
    target="_blank" 
    rel="noreferrer"
    className={`bg-white p-4 rounded-xl shadow-sm border border-slate-200 hover:shadow-md hover:border-indigo-300 transition-all group cursor-pointer flex flex-col justify-between ${compact ? 'h-32' : 'h-36'}`}
  >
    <div className="flex justify-between items-start">
      <div className={`p-2.5 rounded-lg ${colorClass}`}>
        {icon}
      </div>
      <ExternalLink className="w-4 h-4 text-slate-300 group-hover:text-indigo-500 transition-colors" />
    </div>
    <div>
      <h3 className="font-bold text-slate-800 text-sm md:text-base leading-tight">{title}</h3>
      <p className="text-slate-500 text-xs mt-1 line-clamp-1">{desc}</p>
    </div>
  </a>
);

// 3. Snippet Tool Component (Upgraded with Categories)
const SnippetTool = () => {
  const [activeCategory, setActiveCategory] = useState('text'); // 'text' or 'email'
  
  const [snippets, setSnippets] = useState(() => {
    const saved = localStorage.getItem('hubSnippetsV2');
    return saved ? JSON.parse(saved) : [
      { id: 1, type: 'text', title: 'Quick Intro', text: 'Hi! This is [Name] from Bishs RV. Saw you were looking at units online, do you have a minute?' },
      { id: 2, type: 'email', title: 'Follow Up', text: 'Hi [Name],\n\nJust wanted to circle back on the RV we looked at earlier...' }
    ];
  });
  
  const [newTitle, setNewTitle] = useState('');
  const [newText, setNewText] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    localStorage.setItem('hubSnippetsV2', JSON.stringify(snippets));
  }, [snippets]);

  const addSnippet = () => {
    if (!newTitle || !newText) return;
    setSnippets([...snippets, { 
      id: Date.now(), 
      type: activeCategory, 
      title: newTitle, 
      text: newText 
    }]);
    setNewTitle('');
    setNewText('');
  };

  const deleteSnippet = (id) => {
    setSnippets(snippets.filter(s => s.id !== id));
  };

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredSnippets = snippets.filter(s => s.type === activeCategory);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
        <h3 className="font-bold text-slate-800 flex items-center gap-2">
          <Clipboard className="w-5 h-5 text-indigo-600" />
          Snippets
        </h3>
        <span className="text-xs text-slate-500 bg-white border border-slate-200 px-2 py-0.5 rounded-full">
          {filteredSnippets.length}
        </span>
      </div>

      {/* Category Tabs */}
      <div className="flex p-1 bg-slate-100 mx-4 mt-4 rounded-lg">
        <button 
          onClick={() => setActiveCategory('text')}
          className={`flex-1 flex items-center justify-center gap-2 py-1.5 text-sm font-medium rounded-md transition-all ${activeCategory === 'text' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <MessageCircle className="w-4 h-4" /> Texts
        </button>
        <button 
          onClick={() => setActiveCategory('email')}
          className={`flex-1 flex items-center justify-center gap-2 py-1.5 text-sm font-medium rounded-md transition-all ${activeCategory === 'email' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <Mail className="w-4 h-4" /> Emails
        </button>
      </div>

      {/* Snippet List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {filteredSnippets.map(snippet => (
          <div key={snippet.id} className="group bg-slate-50 border border-slate-200 rounded-lg p-3 hover:border-indigo-300 transition-colors">
            <div className="flex justify-between items-center mb-2">
              <h4 className="font-semibold text-slate-700 text-sm">{snippet.title}</h4>
              <button 
                onClick={() => deleteSnippet(snippet.id)}
                className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-500 transition-all"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-slate-600 text-xs md:text-sm line-clamp-3 font-mono bg-white p-2 rounded border border-slate-100 mb-2 whitespace-pre-wrap">
              {snippet.text}
            </p>
            <button 
              onClick={() => copyToClipboard(snippet.text, snippet.id)}
              className={`w-full flex items-center justify-center gap-2 py-1.5 rounded text-xs font-medium transition-colors ${
                copiedId === snippet.id 
                  ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' 
                  : 'bg-white border border-slate-300 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200'
              }`}
            >
              {copiedId === snippet.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              {copiedId === snippet.id ? 'Copied!' : 'Copy'}
            </button>
          </div>
        ))}
        {filteredSnippets.length === 0 && (
          <div className="text-center py-8 text-slate-400 text-xs">No {activeCategory} snippets yet.</div>
        )}
      </div>

      {/* Add New Section */}
      <div className="p-4 border-t border-slate-100 bg-slate-50">
        <div className="space-y-2">
          <input
            type="text"
            placeholder={`New ${activeCategory === 'text' ? 'Text' : 'Email'} Title...`}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <textarea
            placeholder="Type content here..."
            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 h-16 resize-none"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
          />
          <button
            onClick={addSnippet}
            disabled={!newTitle || !newText}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg text-xs font-bold uppercase tracking-wide transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" /> Add to {activeCategory}s
          </button>
        </div>
      </div>
    </div>
  );
};

// 4. Scratchpad Component
const Scratchpad = () => {
  const [note, setNote] = useState(() => localStorage.getItem('hubNote') || '');

  useEffect(() => {
    localStorage.setItem('hubNote', note);
  }, [note]);

  return (
    <div className="bg-amber-50 rounded-2xl shadow-sm border border-amber-200 flex flex-col h-full">
      <div className="p-3 border-b border-amber-100 flex justify-between items-center bg-amber-100/50 rounded-t-2xl">
        <h3 className="font-bold text-amber-800 flex items-center gap-2 text-sm">
          <StickyNote className="w-4 h-4" />
          Scratchpad
        </h3>
        <button 
          onClick={() => setNote('')}
          className="text-amber-600 hover:text-amber-800 text-xs font-medium px-2 py-1 rounded hover:bg-amber-200/50 transition-colors"
        >
          Clear
        </button>
      </div>
      <textarea 
        className="flex-1 bg-transparent p-4 resize-none focus:outline-none text-amber-900 placeholder-amber-500/50 text-sm leading-relaxed"
        placeholder="Quick notes, phone numbers, or reminders..."
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
    </div>
  );
}

// --- Main Application ---
export default function App() {
  const [activeTab, setActiveTab] = useState('hub');
  const [currentTime, setCurrentTime] = useState(new Date());

  // Clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900 flex">
      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <div className="flex-1 md:ml-20 p-4 md:p-6 lg:p-8 overflow-hidden h-screen flex flex-col">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-6 shrink-0">
          <div>
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Mission Control</h1>
            <p className="text-slate-500 text-xs font-medium uppercase tracking-wider mt-1">Sales & Contact Hub</p>
          </div>
          <div className="flex items-center gap-4">
             <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="font-mono font-medium text-slate-600 text-sm">
                {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
              <span className="text-slate-300">|</span>
              <span className="text-slate-500 text-sm">
                {currentTime.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}
              </span>
            </div>
          </div>
        </header>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 flex-1 min-h-0">
          
          {/* Left Column: Tools & Launchers (4 cols) */}
          <div className="md:col-span-4 lg:col-span-3 flex flex-col gap-4 h-full overflow-y-auto pr-2 pb-4 scrollbar-thin scrollbar-thumb-slate-300">
            
            {/* Primary Tools */}
            <div className="grid grid-cols-2 gap-3">
              <LauncherCard 
                title="Google Voice" 
                desc="Calls & SMS"
                icon={<Phone className="w-5 h-5 text-emerald-600" />} 
                colorClass="bg-emerald-100"
                url="https://voice.google.com/" 
                compact
              />
              <LauncherCard 
                title="JD Power" 
                desc="Connect Portal"
                icon={<Car className="w-5 h-5 text-blue-600" />} 
                colorClass="bg-blue-100"
                url="https://www.jdpowerconnect.com/" 
                compact
              />
              <LauncherCard 
                title="Bishs Terminal" 
                desc="Retool Dashboard"
                icon={<Terminal className="w-5 h-5 text-orange-600" />} 
                colorClass="bg-orange-100"
                url="https://bishsterminal.retool.com/" 
                compact
              />
               <LauncherCard 
                title="Say It Better" 
                desc="GPT Refiner"
                icon={<Sparkles className="w-5 h-5 text-purple-600" />} 
                colorClass="bg-purple-100"
                url="https://chatgpt.com/g/g-68a9bd77dbf0819199c83dadb4adcae4-say-it-better" 
                compact
              />
            </div>

            {/* AI Tools Section */}
            <div className="bg-slate-200/50 p-3 rounded-xl border border-slate-200">
               <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 ml-1 flex items-center gap-2">
                 <Bot className="w-3 h-3" /> AI Assistants
               </h4>
               <div className="grid grid-cols-1 gap-2">
                  <a href="https://chatgpt.com/g/g-68a3a366288c8191bd34d28fcf70706b-rv-quick-comp" target="_blank" rel="noreferrer" className="flex items-center gap-3 p-3 bg-white rounded-lg border border-slate-200 hover:border-indigo-300 hover:shadow-sm transition-all group">
                    <div className="bg-teal-100 p-2 rounded-md"><Calculator className="w-4 h-4 text-teal-700"/></div>
                    <div className="flex-1">
                      <div className="font-semibold text-slate-700 text-sm group-hover:text-indigo-600">RV Quick Comp</div>
                    </div>
                    <ExternalLink className="w-3 h-3 text-slate-300 group-hover:text-indigo-400"/>
                  </a>

                  <a href="https://chatgpt.com/g/g-6862bccf686c8191bfa04bae30c7f21d-rv-net-reduction-generator" target="_blank" rel="noreferrer" className="flex items-center gap-3 p-3 bg-white rounded-lg border border-slate-200 hover:border-indigo-300 hover:shadow-sm transition-all group">
                    <div className="bg-rose-100 p-2 rounded-md"><Search className="w-4 h-4 text-rose-700"/></div>
                    <div className="flex-1">
                      <div className="font-semibold text-slate-700 text-sm group-hover:text-indigo-600">Net Reduction</div>
                    </div>
                    <ExternalLink className="w-3 h-3 text-slate-300 group-hover:text-indigo-400"/>
                  </a>

                  <a href="https://chatgpt.com/g/g-680125177408819199e31e6b186f2c2c-rv-appointment-generator" target="_blank" rel="noreferrer" className="flex items-center gap-3 p-3 bg-white rounded-lg border border-slate-200 hover:border-indigo-300 hover:shadow-sm transition-all group">
                    <div className="bg-sky-100 p-2 rounded-md"><Calendar className="w-4 h-4 text-sky-700"/></div>
                    <div className="flex-1">
                      <div className="font-semibold text-slate-700 text-sm group-hover:text-indigo-600">Appt Generator</div>
                    </div>
                    <ExternalLink className="w-3 h-3 text-slate-300 group-hover:text-indigo-400"/>
                  </a>
               </div>
            </div>

            {/* Snippet Tool (Takes remaining height) */}
            <div className="flex-1 min-h-[350px]">
              <SnippetTool />
            </div>

            {/* Scratchpad (Small section at bottom) */}
            <div className="h-40 shrink-0">
              <Scratchpad />
            </div>
          </div>

          {/* Right Column: Google Sheets (8 cols) */}
          <div className="md:col-span-8 lg:col-span-9 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
            <div className="p-3 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-slate-800 flex items-center gap-2 pl-2">
                <FileSpreadsheet className="w-5 h-5 text-emerald-600" />
                Master Lead Sheet
              </h3>
              <div className="flex gap-2">
                 <a 
                   href="https://docs.google.com/spreadsheets/d/1jKHOG20t6dX8f7uKOYwgWY08Qmoo2jutxJx_Rw9nW7g/edit?usp=sharing" 
                   target="_blank" 
                   rel="noreferrer"
                   className="flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-100 hover:border-indigo-200 transition-colors"
                 >
                   Open in Sheets <ExternalLink className="w-3 h-3" />
                 </a>
              </div>
            </div>
            
            {/* Using the /preview endpoint for better embedding compatibility than /edit.
              ID: 1jKHOG20t6dX8f7uKOYwgWY08Qmoo2jutxJx_Rw9nW7g
            */}
            <iframe 
              className="w-full h-full bg-slate-50"
              src="https://docs.google.com/spreadsheets/d/1jKHOG20t6dX8f7uKOYwgWY08Qmoo2jutxJx_Rw9nW7g/preview?widget=true&headers=false"
              title="Google Sheets Embed"
              frameBorder="0"
            ></iframe>
          </div>

        </div>
      </div>
    </div>
  );
}