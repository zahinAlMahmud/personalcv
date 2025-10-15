import React from 'react'
import './App.css'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Education from './components/Education'
import Skills from './components/Skills'
import Contact from './components/Contact'


export default function App() {
return (
<div className="min-h-screen bg-gray-100 text-gray-800">
<Hero />
<main>
<About />
<Experience />
<Education />
<Skills />
<Contact />
</main>
<footer className="text-center py-6 text-sm text-gray-600">© {new Date().getFullYear()} Zahin Al Mahmud</footer>
</div>
)
}