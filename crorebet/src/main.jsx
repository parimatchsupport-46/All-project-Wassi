import React from 'react'
import ChatPage from './ChatPage'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import parse from 'html-react-parser'
import home from './templates/index.html?raw'
import deposit from './templates/deposit-complaint.html?raw'
import withdrawal from './templates/withdrawal-complaint.html?raw'
import email from './templates/email-complaint.html?raw'
import about from './templates/about.html?raw'
import terms from './templates/terms.html?raw'
import initHome from './behaviors/index.js'
import initDeposit from './behaviors/deposit-complaint.js'
import initWithdrawal from './behaviors/withdrawal-complaint.js'
import initEmail from './behaviors/email-complaint.js'
import initAbout from './behaviors/about.js'
import initTerms from './behaviors/terms.js'

const pages = {
  'index.html': [home, initHome],
  'deposit-complaint.html': [deposit, initDeposit],
  'withdrawal-complaint.html': [withdrawal, initWithdrawal],
  'email-complaint.html': [email, initEmail],
  'about.html': [about, initAbout],
  'terms.html': [terms, initTerms],
}
const file = window.location.pathname.split('/').pop() || 'index.html'
const [markup, init] = pages[file] || pages['index.html']
// The original HTML is parsed into React elements; existing form handlers and
// the validated data layer are retained to preserve the site's current behavior.
if (file === 'chat.html') {
  flushSync(() => createRoot(document.getElementById('root')).render(<ChatPage />))
} else {
  flushSync(() => createRoot(document.getElementById('root')).render(<>{parse(markup)}</>))
  init()
}
