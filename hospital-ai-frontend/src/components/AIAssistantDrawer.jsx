import React, { useState, useRef, useEffect } from 'react'
import { api } from '../services/api'
import { Bot, X, Send, Sparkles, Trash2, User, Loader2 } from 'lucide-react'

// Simple markdown table and bold parser
export function formatMessageContent(content) {
  if (!content) return ''

  const lines = content.split('\n')
  const elements = []
  let tableRows = []
  let isTable = false

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()

    if (line.startsWith('|') && line.endsWith('|')) {
      isTable = true
      if (!line.includes('---')) {
        const cells = line.split('|').slice(1, -1).map((c) => c.trim())
        tableRows.push(cells)
      }
      continue
    } else if (isTable) {
      elements.push({ type: 'table', rows: tableRows })
      tableRows = []
      isTable = false
    }

    if (line) {
      elements.push({ type: 'text', content: line })
    } else {
      elements.push({ type: 'break' })
    }
  }

  if (isTable && tableRows.length > 0) {
    elements.push({ type: 'table', rows: tableRows })
  }

  return (
    <div className="space-y-2 text-xs sm:text-sm">
      {elements.map((el, idx) => {
        if (el.type === 'break') return <div key={idx} className="h-1" />
        if (el.type === 'table') {
          const header = el.rows[0] || []
          const body = el.rows.slice(1)
          return (
            <div key={idx} className="overflow-x-auto my-2 rounded-xl border border-[#DAD7CD]">
              <table className="min-w-full text-left text-xs bg-white">
                <thead className="bg-[#F8F7F2] text-[#344E41] border-b border-[#DAD7CD] font-semibold">
                  <tr>
                    {header.map((cell, cIdx) => (
                      <th key={cIdx} className="px-3 py-2">{cell}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DAD7CD]/60">
                  {body.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-[#F8F7F2]">
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-3 py-2 text-[#22332B] font-medium">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        }

        const formatted = el.content.split(/(\*\*.*?\*\*)/g).map((part, pIdx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={pIdx} className="font-bold text-[#344E41]">{part.slice(2, -2)}</strong>
          }
          return part
        })

        if (el.content.startsWith('* ') || el.content.startsWith('- ')) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#588157] mt-2 shrink-0" />
              <p className="text-[#22332B] leading-relaxed">{formatted}</p>
            </div>
          )
        }

        return <p key={idx} className="text-[#22332B] leading-relaxed">{formatted}</p>
      })}
    </div>
  )
}

const QUICK_PROMPTS = [
  'Find all doctors in the hospital',
  'Find all admitted patients',
  'What are the OPD & visiting hours?',
  'Emergency contact & trauma services',
]

export function AiChatPanel({ initialQuery = '', embedded = false, onClose }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: "Hello! I am **CityCare AI Assistant**.\n\nI am connected directly to the live hospital database and handbook. Ask me anything about:\n\n* **Available doctors** and their specializations\n* **Registered patients** & assigned doctors\n* **OPD timings**, admission rules & hospital facilities",
      time: 'Just now',
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)
  const lastTriggeredRef = useRef('')

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  useEffect(() => {
    if (initialQuery && initialQuery !== lastTriggeredRef.current) {
      lastTriggeredRef.current = initialQuery
      handleSendMessage(initialQuery)
    }
  }, [initialQuery])

  const handleSendMessage = async (textToSend) => {
    const query = (textToSend ?? input).trim()
    if (!query || loading) return

    setInput('')
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    const newMessages = [...messages, { role: 'user', text: query, time: nowTime }]
    setMessages(newMessages)
    setLoading(true)

    try {
      const response = await api.askHospitalAi(query)
      setMessages([
        ...newMessages,
        {
          role: 'assistant',
          text: response || "I'm sorry, I couldn't retrieve that information.",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ])
    } catch (err) {
      console.error(err)
      setMessages([
        ...newMessages,
        {
          role: 'assistant',
          text: '⚠️ **Connection Error**: Unable to reach Spring Boot AI backend at `http://localhost:8080/api/v1/hospital/ask`.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setMessages([
      {
        role: 'assistant',
        text: 'Conversation cleared. How can I assist you with doctors, patients, or hospital services?',
        time: 'Just now',
      },
    ])
  }

  return (
    <div
      className={`flex flex-col bg-white ${
        embedded
          ? 'rounded-3xl border border-[#DAD7CD] shadow-sm h-[580px] overflow-hidden'
          : 'w-full max-w-lg h-full shadow-2xl border-l border-[#DAD7CD]'
      }`}
    >
      {/* Header - Dark Forest Green */}
      <div className="px-5 py-4 bg-[#344E41] text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#588157] flex items-center justify-center text-white border border-[#A3B18A]/40">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-base text-white">CityCare AI Assistant</h3>
              <span className="text-[10px] bg-[#588157] text-white px-2 py-0.5 rounded-full font-semibold border border-[#A3B18A]/50">
                Live
              </span>
            </div>
            <p className="text-[11px] text-[#DAD7CD]">Connected to Spring AI & MySQL Database</p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleClear}
            className="p-1.5 rounded-lg text-[#DAD7CD] hover:text-white hover:bg-white/10 transition-colors"
            title="Clear Chat"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          {!embedded && onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#DAD7CD] hover:text-white hover:bg-white/10 transition-colors"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Quick Prompts */}
      <div className="px-4 py-2.5 bg-[#F8F7F2] border-b border-[#DAD7CD] overflow-x-auto whitespace-nowrap flex gap-2">
        {QUICK_PROMPTS.map((prompt, i) => (
          <button
            key={i}
            type="button"
            onClick={() => handleSendMessage(prompt)}
            className="px-3 py-1 rounded-full bg-white border border-[#DAD7CD] hover:border-[#588157] hover:bg-[#F8F7F2] text-[#344E41] text-xs font-medium transition-all shrink-0 flex items-center gap-1.5"
          >
            <Sparkles className="w-3 h-3 text-[#588157]" />
            <span>{prompt}</span>
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#F8F7F2]/60">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.role === 'assistant' && (
              <div className="w-8 h-8 rounded-lg bg-[#344E41] text-white flex items-center justify-center shrink-0 mt-1">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div
              className={`max-w-[85%] rounded-2xl p-3.5 shadow-xs ${
                msg.role === 'user'
                  ? 'bg-[#588157] text-white rounded-br-sm font-medium text-xs sm:text-sm'
                  : 'bg-white border border-[#DAD7CD] text-[#22332B] rounded-bl-sm'
              }`}
            >
              {msg.role === 'user' ? (
                <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
              ) : (
                formatMessageContent(msg.text)
              )}
              <div
                className={`text-[10px] mt-1.5 text-right ${
                  msg.role === 'user' ? 'text-[#DAD7CD]' : 'text-[#6B7A70]'
                }`}
              >
                {msg.time}
              </div>
            </div>

            {msg.role === 'user' && (
              <div className="w-8 h-8 rounded-lg bg-[#344E41] text-white flex items-center justify-center shrink-0 mt-1">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex gap-3 justify-start">
            <div className="w-8 h-8 rounded-lg bg-[#344E41] text-white flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-white border border-[#DAD7CD] rounded-2xl rounded-bl-sm p-3.5 flex items-center gap-2 text-xs text-[#4A5A51]">
              <Loader2 className="w-4 h-4 text-[#588157] animate-spin" />
              <span>Checking hospital records & formulating response...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t border-[#DAD7CD]">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleSendMessage()
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            placeholder="Ask about doctors, patients, OPD timings..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            className="flex-1 px-4 py-2.5 bg-[#F8F7F2] border border-[#DAD7CD] rounded-xl text-sm text-[#22332B] placeholder-[#6B7A70] focus:outline-none focus:ring-2 focus:ring-[#A3B18A]/40 focus:border-[#588157] transition-all disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="px-4 py-2.5 bg-[#588157] hover:bg-[#344E41] text-white rounded-xl transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  )
}

export default function AIAssistantDrawer({ isOpen, onClose, initialQuery }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#1D2C25]/40 backdrop-blur-sm flex justify-end">
      <AiChatPanel initialQuery={initialQuery} onClose={onClose} />
    </div>
  )
}
