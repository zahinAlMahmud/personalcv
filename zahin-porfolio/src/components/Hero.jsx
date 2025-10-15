import React from 'react'
import { site } from '../data/siteData'


export default function Hero() {
return (
<header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
<div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-8">
<div className="flex-1">
<h1 className="text-4xl font-bold">{site.name}</h1>
<p className="mt-2 text-lg">{site.title} — {site.location}</p>
<p className="mt-4 max-w-xl">Skilled software engineer proficient in web development and data entry, with strong communication and adaptability.</p>
<div className="mt-6 flex gap-3">
<a href={`mailto:${site.email}`} className="bg-white text-indigo-700 px-4 py-2 rounded shadow">Email</a>
<a href="#contact" className="border border-white px-4 py-2 rounded">Contact</a>
</div>
</div>
<div className="w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-lg">
<img src="/profile.jpg" alt="Profile" className="w-full h-full object-cover" />
</div>
</div>
</header>
)
}