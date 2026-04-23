/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Book, X, Clock, BrainCircuit } from 'lucide-react';
import { getRecentLessons } from '../services/lessonService';
import { Lesson } from '../types';

interface LessonBookProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LessonBook: React.FC<LessonBookProps> = ({ isOpen, onClose }) => {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      getRecentLessons(15)
        .then(setLessons)
        .finally(() => setLoading(false));
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#0a0a0a] border-l border-white/10 z-[101] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-[#0d0d0d]">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-lg border border-cyan-500/30">
                  <Book className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight">Lesson Book</h3>
                  <p className="text-[10px] text-cyan-500/70 uppercase tracking-widest font-mono">Collective Intelligence</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {loading ? (
                <div className="flex flex-col items-center justify-center h-64 space-y-4">
                  <div className="w-10 h-10 border-2 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin" />
                  <p className="text-gray-500 font-mono text-xs uppercase tracking-widest">Accessing Knowledge Base...</p>
                </div>
              ) : lessons.length === 0 ? (
                <div className="text-center py-20">
                  <BrainCircuit className="w-12 h-12 text-gray-800 mx-auto mb-4" />
                  <p className="text-gray-500 italic">The training database is currently empty. Start a search to record a new lesson.</p>
                </div>
              ) : (
                lessons.map((lesson, idx) => (
                  <motion.div
                    key={lesson.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="relative group"
                  >
                    <div className="absolute -left-3 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                          {lesson.anonymousAction}
                        </h4>
                        <div className="flex items-center gap-1 text-[10px] text-gray-500 font-mono shrink-0">
                          <Clock size={10} />
                          {lesson.createdAt?.toDate ? lesson.createdAt.toDate().toLocaleDateString() : 'Recent'}
                        </div>
                      </div>
                      
                      <div className="p-3 bg-white/[0.02] border border-white/5 rounded-lg text-xs text-gray-400 font-mono leading-relaxed group-hover:border-cyan-500/20 transition-all">
                        {lesson.aiSummary.split('\n').map((line, i) => (
                          <div key={i} className="mb-1 last:mb-0 truncate">{line}</div>
                        ))}
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <span className="px-1.5 py-0.5 rounded-sm bg-cyan-500/10 text-[9px] text-cyan-400 border border-cyan-500/20 uppercase tracking-tighter">
                          ANONYMOUS_STAKEHOLDER
                        </span>
                        <div className="h-[1px] flex-1 bg-gradient-to-r from-white/5 to-transparent" />
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            <div className="p-6 border-t border-white/5 bg-[#0d0d0d]">
              <p className="text-[10px] text-gray-600 leading-relaxed italic">
                Stewardship: User identities are stripped before storage. This centralized database helps refine AI synthesis for future curious minds.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
