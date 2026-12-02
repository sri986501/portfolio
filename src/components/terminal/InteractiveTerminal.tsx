'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';
import { CornerDownLeft } from 'lucide-react';

interface TerminalLine {
  id: string;
  type: 'input' | 'output' | 'error' | 'system';
  text: string | React.ReactNode;
}

export const InteractiveTerminal: React.FC = () => {
  const { user, projects, connectors, contests, setTheme } = useDeveloperStore();
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<TerminalLine[]>([
    { id: '1', type: 'system', text: 'DevOS CLI v3.5.0 [Type "help" for available commands]' },
    { id: '2', type: 'system', text: `Logged in as: ${user.username} (Developer Score: ${user.developerScore} pts)` }
  ]);

  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim().toLowerCase();
    if (!trimmed) return;

    const newHistory: TerminalLine[] = [
      ...history,
      { id: Date.now().toString(), type: 'input', text: `devos@${user.username}:~$ ${cmdStr}` }
    ];

    const args = trimmed.split(' ');
    const mainCmd = args[0];

    switch (mainCmd) {
      case 'help':
        newHistory.push({
          id: (Date.now() + 1).toString(),
          type: 'output',
          text: (
            <div className="space-y-1 my-1 text-slate-300">
              <p className="text-violet-400 font-bold">Available Commands:</p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                <div><span className="text-emerald-400 font-mono">about</span> - Profile snapshot</div>
                <div><span className="text-emerald-400 font-mono">skills</span> - Tech stack breakdown</div>
                <div><span className="text-emerald-400 font-mono">projects</span> - Production projects</div>
                <div><span className="text-emerald-400 font-mono">stats</span> - Competitive programming metrics</div>
                <div><span className="text-emerald-400 font-mono">resume</span> - Digital resume summary</div>
                <div><span className="text-emerald-400 font-mono">contact</span> - Email, phone, location</div>
                <div><span className="text-emerald-400 font-mono">github</span> - Open GitHub profile</div>
                <div><span className="text-emerald-400 font-mono">linkedin</span> - Open LinkedIn profile</div>
                <div><span className="text-emerald-400 font-mono">leetcode</span> - Open LeetCode profile</div>
                <div><span className="text-emerald-400 font-mono">codechef</span> - Open CodeChef profile</div>
                <div><span className="text-emerald-400 font-mono">connectors</span> - Platform status (15 total)</div>
                <div><span className="text-emerald-400 font-mono">theme [mode]</span> - Switch OS theme</div>
                <div><span className="text-emerald-400 font-mono">clear</span> - Clear terminal window</div>
              </div>
            </div>
          )
        });
        break;

      case 'about':
        newHistory.push({
          id: (Date.now() + 1).toString(),
          type: 'output',
          text: `${user.name} — ${user.title}\nTagline: "${user.bio}"\nLocation: ${user.location}\nEducation: B.Tech Artificial Intelligence and Data Science (CGPA: 8.43)\nRole: Full Stack AI Engineer / Full Stack Python Developer`
        });
        break;

      case 'skills':
        newHistory.push({
          id: (Date.now() + 1).toString(),
          type: 'output',
          text: '• Programming Languages: Python, C++, Java, TypeScript, C\n• Web Technologies: HTML, CSS, JavaScript, TypeScript, Next.js, Django, Flask, REST APIs\n• Backend: Python, Django, Flask, REST APIs, Prisma\n• Databases: MongoDB, MySQL, Supabase, Oracle\n• AI / ML: Artificial Intelligence, Machine Learning, Natural Language Processing, Deep Learning, TF-IDF, Cosine Similarity, Speech Recognition, Semantic Analysis, LSTM, CNN, Scikit-learn\n• GenAI & Tools: Antigravity, Cursor, Claude, AI-assisted development, AI integration, VS Code, Git, GitHub, Supabase\n• Strongest Skill: Python Full Stack Development + AI Integration'
        });
        break;

      case 'projects':
        newHistory.push({
          id: (Date.now() + 1).toString(),
          type: 'output',
          text: projects.map(p => `• ${p.title} [${p.category}]: ${p.tagline}`).join('\n')
        });
        break;

      case 'stats':
        newHistory.push({
          id: (Date.now() + 1).toString(),
          type: 'output',
          text: `• 500+ LeetCode problems solved\n• 500+ problems solved across coding platforms\n• Participated in 50+ global competitive programming contests\n• 1400+ rating\n• Top 15 among 400+ students in a college-level competitive programming competition`
        });
        break;

      case 'resume':
        newHistory.push({
          id: (Date.now() + 1).toString(),
          type: 'output',
          text: `Sriprabanchan V — Resume available at /resume.\nTemplates: Professional, ATS-Optimized, Modern, Minimal, Corporate.\nExport: PDF, Markdown, JSON.`
        });
        break;

      case 'contact':
        newHistory.push({
          id: (Date.now() + 1).toString(),
          type: 'output',
          text: `Email: ${user.email}\nPhone: +91 6381168356\nLocation: ${user.location}\nLinkedIn: https://linkedin.com/in/sriprabanchan-vetriyazhagan\nGitHub: https://github.com/sri986501\nLeetCode: https://leetcode.com/711524bad163\nCodeChef: https://codechef.com/users/sriveridevi`
        });
        break;

      case 'github':
        if (typeof window !== 'undefined') window.open('https://github.com/sri986501', '_blank');
        newHistory.push({ id: (Date.now() + 1).toString(), type: 'system', text: 'Opening GitHub profile in new tab...' });
        break;

      case 'linkedin':
        if (typeof window !== 'undefined') window.open('https://linkedin.com/in/sriprabanchan-vetriyazhagan', '_blank');
        newHistory.push({ id: (Date.now() + 1).toString(), type: 'system', text: 'Opening LinkedIn profile in new tab...' });
        break;

      case 'leetcode':
        if (typeof window !== 'undefined') window.open('https://leetcode.com/711524bad163', '_blank');
        newHistory.push({ id: (Date.now() + 1).toString(), type: 'system', text: 'Opening LeetCode profile in new tab...' });
        break;

      case 'codechef':
        if (typeof window !== 'undefined') window.open('https://codechef.com/users/sriveridevi', '_blank');
        newHistory.push({ id: (Date.now() + 1).toString(), type: 'system', text: 'Opening CodeChef profile in new tab...' });
        break;

      case 'connectors':
        newHistory.push({
          id: (Date.now() + 1).toString(),
          type: 'output',
          text: `Active connectors (${connectors.filter(c => c.connected).length}/15): ${connectors.filter(c => c.connected).map(c => c.name).join(', ')}`
        });
        break;

      case 'theme':
        if (args[1] && ['dark', 'midnight', 'cyberpunk', 'synthwave', 'light'].includes(args[1])) {
          setTheme(args[1] as any);
          newHistory.push({ id: (Date.now() + 1).toString(), type: 'system', text: `Theme updated to: ${args[1]}` });
        } else {
          newHistory.push({ id: (Date.now() + 1).toString(), type: 'error', text: 'Usage: theme [dark|midnight|cyberpunk|synthwave|light]' });
        }
        break;

      case 'reset':
        useDeveloperStore.getState().resetToDefaults();
        if (typeof window !== 'undefined') localStorage.removeItem('dev-os-store-v1');
        newHistory.push({ id: (Date.now() + 1).toString(), type: 'system', text: '✅ Platform data reset to initial defaults.' });
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      default:
        newHistory.push({
          id: (Date.now() + 1).toString(),
          type: 'error',
          text: `Command not recognized: "${cmdStr}". Type "help" for command list.`
        });
        break;
    }

    setHistory(newHistory);
    setInputVal('');
  };

  return (
    <div className="w-full h-full bg-slate-950/90 border border-slate-800 rounded-2xl p-4 font-mono text-xs flex flex-col shadow-2xl overflow-hidden">
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
          <span className="text-slate-400 text-[11px] font-sans">devos-cli — zsh</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 pr-2 leading-relaxed">
        {history.map((item) => (
          <div key={item.id}>
            {item.type === 'input' && <div className="text-indigo-400 font-semibold">{item.text}</div>}
            {item.type === 'output' && <div className="text-slate-300 whitespace-pre-wrap">{item.text}</div>}
            {item.type === 'system' && <div className="text-slate-400 italic">{item.text}</div>}
            {item.type === 'error' && <div className="text-rose-400">{item.text}</div>}
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleCommand(inputVal);
        }}
        className="mt-3 pt-3 border-t border-slate-800/80 flex items-center gap-2"
      >
        <span className="text-emerald-400 font-bold">devos@user:~$</span>
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="type 'help' or command..."
          className="flex-1 bg-transparent border-none outline-none text-white text-xs font-mono placeholder-slate-600 focus:ring-0"
          autoFocus
        />
        <button type="submit" className="text-slate-400 hover:text-indigo-400">
          <CornerDownLeft className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};
