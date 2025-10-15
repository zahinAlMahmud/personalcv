import React from 'react'
import { education } from '../data/siteData'


export default function Education() {
return (
<section className="py-12 bg-white">
<div className="container mx-auto px-6">
<h2 className="text-2xl font-semibold">Education</h2>
<div className="mt-6 space-y-4">
{education.map((ed, idx) => (
<div key={idx} className="p-4 border rounded">
<h3 className="font-semibold">{ed.school}</h3>
<p className="text-sm text-gray-600">{ed.degree} • {ed.year} • {ed.result}</p>
</div>
))}
</div>
</div>
</section>
)
}