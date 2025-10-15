import React from 'react'
import { experience } from '../data/siteData'


export default function Experience() {
return (
<section className="py-12 bg-gray-50">
<div className="container mx-auto px-6">
<h2 className="text-2xl font-semibold">Work Experience</h2>
<div className="mt-6 space-y-6">
{experience.map((exp, idx) => (
<div key={idx} className="p-4 bg-white rounded shadow">
<div className="flex justify-between">
<div>
<h3 className="font-semibold">{exp.role} — {exp.company}</h3>
<p className="text-sm text-gray-600">{exp.period}</p>
</div>
</div>
<ul className="mt-3 list-disc list-inside">
{exp.bullets.map((b, i) => <li key={i}>{b}</li>)}
</ul>
</div>
))}
</div>
</div>
</section>
)
}